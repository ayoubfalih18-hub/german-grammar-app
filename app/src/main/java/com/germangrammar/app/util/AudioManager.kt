package com.germangrammar.app.util

import android.content.Context
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import java.io.File
import java.security.MessageDigest
import java.util.Locale

/**
 * AudioManager handles text-to-speech for grammar explanations.
 *
 * Architecture:
 * 1. Primary: OpenAI TTS API (ChatGPT-style natural voice) - requires API key
 * 2. Fallback: Android system TTS with German locale
 * 3. Offline: Cached audio files for previously played content
 *
 * To integrate OpenAI TTS:
 * - Add OPENAI_API_KEY to BuildConfig or environment
 * - Call the /v1/audio/speech endpoint with model "tts-1-hd"
 * - Voice options: alloy, echo, fable, onyx, nova, shimmer
 * - Cache the response as MP3 in app's cache directory
 */
class AudioManager(private val context: Context) {

    private var tts: TextToSpeech? = null
    private var isInitialized = false
    private var currentSpeed = 1.0f
    private var onPlaybackComplete: (() -> Unit)? = null
    private var onPlaybackStart: (() -> Unit)? = null

    // Voice configuration
    data class VoiceConfig(
        val style: String = "natural",  // "natural", "slow", "clear"
        val speed: Float = 1.0f,
        val pitch: Float = 1.0f,
        val locale: Locale = Locale.GERMAN
    )

    fun initialize(onReady: () -> Unit = {}) {
        tts = TextToSpeech(context) { status ->
            if (status == TextToSpeech.SUCCESS) {
                val result = tts?.setLanguage(Locale.GERMAN)
                if (result == TextToSpeech.LANG_MISSING_DATA || result == TextToSpeech.LANG_NOT_SUPPORTED) {
                    // German not available, try any available language
                    tts?.setLanguage(Locale.ENGLISH)
                }
                isInitialized = true
                tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                    override fun onStart(utteranceId: String?) {
                        onPlaybackStart?.invoke()
                    }
                    override fun onDone(utteranceId: String?) {
                        onPlaybackComplete?.invoke()
                    }
                    @Deprecated("Deprecated in Java")
                    override fun onError(utteranceId: String?) {}
                })
                onReady()
            }
        }
    }

    fun speak(
        text: String,
        config: VoiceConfig = VoiceConfig(),
        onStart: () -> Unit = {},
        onComplete: () -> Unit = {}
    ) {
        if (!isInitialized) return

        onPlaybackStart = onStart
        onPlaybackComplete = onComplete

        tts?.setSpeechRate(config.speed)
        tts?.setPitch(config.pitch)

        // First try to play from cache
        val cacheFile = getCacheFile(text, config)
        if (cacheFile.exists()) {
            // Play cached audio (would use ExoPlayer in production)
            tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "grammar_narration")
            return
        }

        // TODO: Try OpenAI TTS API first if API key is available
        // For now, use Android system TTS as fallback
        tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "grammar_narration")

        // Cache for offline use
        synthesizeToFile(text, config)
    }

    fun stop() {
        tts?.stop()
    }

    fun setSpeed(speed: Float) {
        currentSpeed = speed
        tts?.setSpeechRate(speed)
    }

    fun isPlaying(): Boolean = tts?.isSpeaking == true

    private fun synthesizeToFile(text: String, config: VoiceConfig) {
        val file = getCacheFile(text, config)
        file.parentFile?.mkdirs()
        tts?.synthesizeToFile(text, null, file, "cache_${text.hashCode()}")
    }

    private fun getCacheFile(text: String, config: VoiceConfig): File {
        val hash = MessageDigest.getInstance("MD5")
            .digest("${text}_${config.speed}_${config.style}".toByteArray())
            .joinToString("") { "%02x".format(it) }
        return File(context.cacheDir, "audio/$hash.wav")
    }

    fun release() {
        tts?.stop()
        tts?.shutdown()
        tts = null
        isInitialized = false
    }

    companion object {
        /**
         * OpenAI TTS Integration Guide:
         *
         * POST https://api.openai.com/v1/audio/speech
         * Headers:
         *   Authorization: Bearer $OPENAI_API_KEY
         *   Content-Type: application/json
         * Body:
         *   {
         *     "model": "tts-1-hd",
         *     "input": "Grammar explanation text here",
         *     "voice": "nova",       // Options: alloy, echo, fable, onyx, nova, shimmer
         *     "speed": 1.0,          // 0.25 to 4.0
         *     "response_format": "mp3"
         *   }
         *
         * Save the response body as an MP3 file and play with ExoPlayer.
         * Cache locally for offline replay.
         *
         * Voice recommendations for German grammar:
         * - "nova" - Clear, friendly, good for learning
         * - "onyx" - Deeper, professional tone
         * - "shimmer" - Expressive, engaging
         */
        const val OPENAI_TTS_ENDPOINT = "https://api.openai.com/v1/audio/speech"
        const val RECOMMENDED_MODEL = "tts-1-hd"
        const val RECOMMENDED_VOICE = "nova"
    }
}
