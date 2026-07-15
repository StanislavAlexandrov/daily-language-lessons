// src/index.js

const ALL_LANGUAGE_CONFIGS = [
	{
		targetLanguage: 'French',
		flag: '🇫🇷',
		learnerLevel: 'pre-intermediate (A2, moving toward B1)',
		voice: {
			languageCode: 'fr-FR',
			name: 'fr-FR-Wavenet-E',
			ssmlGender: 'FEMALE',
		},
		jsonFields: {
			target: 'frenchText',
			translation: 'coachNotes',
		},
		styleInstructions: `
- Teach natural, broadly understandable spoken French used in everyday life in France.
- Keep most language high-frequency and comfortably A2. Include only one small B1 stretch per lesson.
- Prefer "on" over "nous", use common elisions, and drop "ne" naturally, but avoid heavy slang.
- The learner already understands some French. Prioritize speaking fluency, useful connectors, and confidence over basic vocabulary lists.
`,
		curriculum: [
			{
				title: 'Natural greetings and check-ins',
				goal: 'Open and close a friendly conversation using Salut, ça va ?, Ça va bien, et toi ?, Quoi de neuf ?, and Bonne journée.',
			},
			{
				title: 'Keep the conversation moving',
				goal: 'React naturally using Ah bon ?, D’accord, Et toi ?, Et après ?, and Ça dépend.',
			},
			{
				title: 'Ask for clarification',
				goal: 'Use Tu peux répéter ?, Plus lentement, s’il te plaît, Ça veut dire quoi ?, and Comment on dit... ?',
			},
			{
				title: 'Say what you want and prefer',
				goal: 'Use Je voudrais..., J’aimerais..., Je préfère..., and Ça me plaît to express choices naturally.',
			},
			{
				title: 'Talk about your normal day',
				goal: 'Describe a routine using present-tense verbs and d’abord, ensuite, puis, normalement, and souvent.',
			},
			{
				title: 'Talk about yesterday',
				goal: 'Use common passé composé forms such as j’ai fait, j’ai vu, je suis allé, and c’était.',
			},
			{
				title: 'Week-one consolidation',
				goal: 'Combine greetings, reactions, clarification, preferences, routine, and recent past in one guided short conversation.',
			},
			{
				title: 'Make plans with on',
				goal: 'Use On va..., On peut..., Tu veux... ?, J’ai prévu de..., and future proche to suggest plans.',
			},
			{
				title: 'Give opinions and reasons',
				goal: 'Connect thoughts using Je pense que..., Je trouve que..., parce que, mais, donc, and pourtant.',
			},
			{
				title: 'Use y and en naturally',
				goal: 'Practice high-frequency chunks such as J’y vais, J’en veux, J’en ai besoin, and Tu en penses quoi ?',
			},
			{
				title: 'Solve a practical problem',
				goal: 'Use J’ai besoin de..., Il faut..., Est-ce que je peux... ?, and Vous pouvez m’aider ?',
			},
			{
				title: 'Sound more naturally conversational',
				goal: 'Recognize and use spoken forms such as C’est pas, T’es, Y a, On va, plus a few restrained fillers like alors and du coup.',
			},
			{
				title: 'Tell a short story',
				goal: 'Combine passé composé for events with a little imparfait for background using c’était, il y avait, and je faisais.',
			},
			{
				title: 'Two-minute conversation review',
				goal: 'Combine the full sprint into a natural conversation with questions, reactions, opinions, past events, and future plans.',
			},
		],
	},
	{
		targetLanguage: 'Spanish',
		flag: '🇲🇽',
		learnerLevel: 'absolute beginner, building a practical survival foundation',
		voice: {
			languageCode: 'es-US',
			name: 'es-US-Neural2-A',
			ssmlGender: 'FEMALE',
		},
		jsonFields: {
			target: 'spanishText',
			translation: 'coachNotes',
		},
		styleInstructions: `
- Teach practical Mexican-influenced Spanish commonly heard around Sugar Land and Houston, Texas.
- Use polite service-interaction language and broadly understood Mexican Spanish. Never use vosotros.
- Use local or Spanglish vocabulary only when it is genuinely common locally, and always mention the standard alternative in the coach notes.
- Keep the lesson confidence-building and immediately usable. Do not overload the learner with conjugation tables or grammar terminology.
`,
		curriculum: [
			{
				title: 'The Sugar Land polite start',
				goal: 'Use Buenos días, Buenas tardes, Gracias, igualmente, and Que tenga un buen día.',
			},
			{
				title: 'Ask for repetition politely',
				goal: 'Use ¿Mande?, Disculpe, ¿Puede repetirlo?, and Más despacio, por favor.',
			},
			{
				title: 'English cognate cheat codes',
				goal: 'Turn useful English -tion words into Spanish -ción words and -ty words into -dad words while keeping Spanish vowels clean.',
			},
			{
				title: 'Order at a taquería',
				goal: 'Use Me da..., Quiero..., por favor, para aquí, para llevar, con..., and sin....',
			},
			{
				title: 'Find things at H-E-B',
				goal: 'Use ¿Dónde está... ?, ¿Dónde están... ?, el baño, la salida, and a few useful store locations.',
			},
			{
				title: 'Friendly Texas small talk',
				goal: 'Use ¿Cómo está?, Todo bien, gracias. ¿Y usted?, Hace calor, and a friendly goodbye.',
			},
			{
				title: 'Week-one consolidation',
				goal: 'Combine greetings, clarification, ordering or location, thanks, and a goodbye in one guided tiny exchange.',
			},
			{
				title: 'Build sentences with quiero',
				goal: 'Use Quiero + infinitive or noun in chunks such as Quiero pagar, Quiero ordenar, and Quiero comprar esto.',
			},
			{
				title: 'Build sentences with necesito',
				goal: 'Use Necesito + noun or infinitive in chunks such as Necesito ayuda, Necesito hablar con..., and Necesito pagar esto.',
			},
			{
				title: 'Numbers and money',
				goal: 'Use the most useful small numbers and ask ¿Cuánto cuesta? and ¿Cuánto es? at a register.',
			},
			{
				title: 'Ask permission with puedo',
				goal: 'Use ¿Puedo pasar?, ¿Puedo pagar con tarjeta?, ¿Puedo ver esto?, and other Puedo + infinitive chunks.',
			},
			{
				title: 'Houston Mexican Spanish and careful Spanglish',
				goal: 'Recognize locally common words such as checar, la troca, and lonche, while also learning their standard alternatives.',
			},
			{
				title: 'Repair a conversation',
				goal: 'Use No entiendo, Entiendo un poco, ¿Cómo se dice... ?, ¿Habla inglés?, and Más despacio, por favor.',
			},
			{
				title: 'Two-minute Sugar Land survival review',
				goal: 'Combine the full sprint into a practical conversation involving greeting, asking, understanding, paying, and closing politely.',
			},
		],
	},
];

const COURSE_START_DATE = '2026-06-04';
const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

function getCoursePosition(curriculumLength, now = new Date()) {
	const start = Date.parse(`${COURSE_START_DATE}T00:00:00Z`);
	const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
	const elapsedDays = Math.max(0, Math.floor((today - start) / MILLISECONDS_PER_DAY));

	return {
		elapsedDays,
		dayIndex: elapsedDays % curriculumLength,
		dayNumber: (elapsedDays % curriculumLength) + 1,
		cycleNumber: Math.floor(elapsedDays / curriculumLength) + 1,
	};
}

// ---------------------------------------------------------------------------
// Retry helper
// ---------------------------------------------------------------------------

async function fetchWithRetry(url, options = {}, retries = 3, backoff = 500) {
	for (let i = 0; i < retries; i++) {
		try {
			return await fetch(url, options);
		} catch (err) {
			if (i < retries - 1) {
				await new Promise((res) => setTimeout(res, backoff * Math.pow(2, i)));
			} else {
				throw err;
			}
		}
	}
}

const WEBHOOK_PATH = '/webhook';
const TELEGRAM_SECRET_HEADER = 'X-Telegram-Bot-Api-Secret-Token';

function jsonResponse(data, status = 200) {
	return new Response(JSON.stringify(data, null, 2), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

function configuredWebhookUrl(env) {
	if (!env.TELEGRAM_WEBHOOK_URL) return null;

	const url = new URL(env.TELEGRAM_WEBHOOK_URL);
	if (url.protocol !== 'https:') {
		throw new Error('TELEGRAM_WEBHOOK_URL must use https.');
	}
	if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
		throw new Error('TELEGRAM_WEBHOOK_URL must not point at a local development host.');
	}
	if (url.pathname === '/' || url.pathname === '') {
		url.pathname = WEBHOOK_PATH;
	}
	if (url.pathname !== WEBHOOK_PATH) {
		throw new Error('TELEGRAM_WEBHOOK_URL must be the Worker origin or end with /webhook.');
	}
	if (url.search || url.hash) {
		throw new Error('TELEGRAM_WEBHOOK_URL must not include query parameters or a hash.');
	}

	return url.toString();
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export default {
	// -------------------------------------------------------------------------
	// Scheduled trigger
	// -------------------------------------------------------------------------
	async scheduled(event, env, ctx) {
		console.log('Starting daily language lesson generation.');

		const lessonPromises = ALL_LANGUAGE_CONFIGS.map((config) => this.generateAndSendLesson(config, env));
		const results = await Promise.allSettled(lessonPromises);

		results.forEach((result, index) => {
			if (result.status === 'rejected') {
				const lang = ALL_LANGUAGE_CONFIGS[index].targetLanguage;
				console.error(`Lesson generation failed for ${lang}:`, result.reason);
			}
		});

		// Send a single heartbeat button after all lessons — used to verify
		// the webhook is still registered and responding the next day
		await this.sendHeartbeat(env);
		await this.ensureWebhook(env);

		console.log('All language lesson tasks processed.');
	},

	// -------------------------------------------------------------------------
	// HTTP entrypoint
	// -------------------------------------------------------------------------
	async fetch(request, env, ctx) {
		const url = new URL(request.url);

		if (request.method === 'GET' && url.pathname === '/') {
			return new Response('Daily Language Lesson Worker is running!');
		}

		if (request.method === 'GET' && url.pathname === '/setup-webhook') {
			const secret = url.searchParams.get('secret');
			if (secret !== env.TRIGGER_SECRET) {
				return new Response('Unauthorized', { status: 401 });
			}
			return this.setupWebhook(request, env);
		}

		if (request.method === 'POST' && url.pathname === '/trigger') {
			const token = request.headers.get('X-Trigger-Token');
			if (!token || token !== env.TRIGGER_SECRET) {
				return new Response('Unauthorized', { status: 401 });
			}
			const lang = url.searchParams.get('lang');
			const configs = lang
				? ALL_LANGUAGE_CONFIGS.filter((c) => c.targetLanguage.toLowerCase() === lang.toLowerCase())
				: ALL_LANGUAGE_CONFIGS;
			if (lang && configs.length === 0) {
				return new Response(`Unknown language: ${lang}`, { status: 400 });
			}
			ctx.waitUntil(
				(async () => {
					await Promise.allSettled(configs.map((c) => this.generateAndSendLesson(c, env)));
					await this.sendHeartbeat(env);
					await this.ensureWebhook(env);
				})(),
			);
			return new Response(`Triggered lesson(s) for: ${configs.map((c) => c.targetLanguage).join(', ')}`);
		}

		if (request.method === 'GET' && url.pathname === '/webhook-info') {
			const secret = url.searchParams.get('secret');
			if (secret !== env.TRIGGER_SECRET) {
				return new Response('Unauthorized', { status: 401 });
			}
			return this.webhookInfo(env);
		}

		if (request.method === 'POST' && url.pathname === '/webhook') {
			return this.handleTelegramWebhook(request, env, ctx);
		}

		return new Response('Not Found', { status: 404 });
	},

	// -------------------------------------------------------------------------
	// Register webhook
	// -------------------------------------------------------------------------
	async setupWebhook(request, env) {
		let webhookUrl;
		try {
			webhookUrl = configuredWebhookUrl(env);
		} catch (error) {
			return jsonResponse({ ok: false, error: error.message }, 500);
		}

		if (!webhookUrl) {
			return jsonResponse({ ok: false, error: 'Missing TELEGRAM_WEBHOOK_URL.' }, 500);
		}

		try {
			const setup = await this.setTelegramWebhook(env, webhookUrl);
			const info = await this.getTelegramWebhookInfo(env);
			return jsonResponse({ ok: true, expectedUrl: webhookUrl, setup, webhookInfo: info.result });
		} catch (error) {
			return jsonResponse({ ok: false, expectedUrl: webhookUrl, error: error.message }, 502);
		}
	},

	async webhookInfo(env) {
		let expectedUrl = null;
		try {
			expectedUrl = configuredWebhookUrl(env);
		} catch (error) {
			return jsonResponse({ ok: false, error: error.message }, 500);
		}

		try {
			const info = await this.getTelegramWebhookInfo(env);
			const currentUrl = info.result?.url || '';
			return jsonResponse({
				ok: true,
				expectedUrl,
				currentUrl,
				matchesExpected: Boolean(expectedUrl && currentUrl === expectedUrl),
				webhookInfo: info.result,
			});
		} catch (error) {
			return jsonResponse({ ok: false, expectedUrl, error: error.message }, 502);
		}
	},

	// -------------------------------------------------------------------------
	// Heartbeat button — sent at end of each daily run
	// Tap it the next morning to confirm the webhook survived overnight
	// -------------------------------------------------------------------------
	async sendHeartbeat(env) {
		const now = new Date().toISOString();
		const res = await fetchWithRetry(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				chat_id: env.TELEGRAM_CHAT_ID,
				text: `🫀 Webhook heartbeat — ${now}\nTap the button below tomorrow to confirm the webhook is still alive.`,
				reply_markup: {
					inline_keyboard: [[{ text: '✅ Tap to confirm webhook alive', callback_data: 'heartbeat:ping' }]],
				},
			}),
		});
		if (!res.ok) {
			const errText = await res.text();
			console.error(`sendHeartbeat failed: ${res.status} ${errText}`);
		}
	},

	async ensureWebhook(env) {
		let expectedUrl;
		try {
			expectedUrl = configuredWebhookUrl(env);
		} catch (error) {
			console.error('Webhook config error:', error);
			return;
		}

		if (!expectedUrl) {
			console.warn('Skipping webhook check: TELEGRAM_WEBHOOK_URL is not configured.');
			return;
		}

		try {
			const info = await this.getTelegramWebhookInfo(env);
			const currentUrl = info.result?.url || '';
			if (currentUrl === expectedUrl) {
				if (info.result?.last_error_message) {
					console.warn('Telegram webhook last error:', info.result.last_error_message);
				}
				return;
			}

			await this.setTelegramWebhook(env, expectedUrl);
			await this.sendTextToTelegram(
				`🔧 Telegram webhook repaired.\n\nPrevious URL: ${currentUrl || '(empty)'}\nExpected URL: ${expectedUrl}`,
				env.TELEGRAM_BOT_TOKEN,
				env.TELEGRAM_CHAT_ID,
			);
		} catch (error) {
			console.error('Webhook check failed:', error);
			await this.sendErrorToTelegram(`Webhook check failed: ${error.message}`, env.TELEGRAM_BOT_TOKEN, env.TELEGRAM_CHAT_ID);
		}
	},

	// -------------------------------------------------------------------------
	// Webhook handler — MINIMAL, heartbeat only, no quiz logic
	// -------------------------------------------------------------------------
	async handleTelegramWebhook(request, env, ctx) {
		if (env.TELEGRAM_WEBHOOK_SECRET && request.headers.get(TELEGRAM_SECRET_HEADER) !== env.TELEGRAM_WEBHOOK_SECRET) {
			console.warn('Rejected Telegram webhook request with invalid secret header.');
			return new Response('Unauthorized', { status: 401 });
		}

		let update;
		try {
			update = await request.json();
		} catch {
			return new Response('Bad Request', { status: 400 });
		}

		console.log(
			'Webhook update type:',
			Object.keys(update)
				.filter((k) => k !== 'update_id')
				.join(', '),
		);

		if (update.callback_query) {
			const { id: callbackId, data: callbackData } = update.callback_query;
			console.log('callback_data received:', callbackData);

			ctx.waitUntil(
				fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({
						callback_query_id: callbackId,
						text: '✅ Webhook is alive and registered',
						show_alert: true,
					}),
				}).catch((e) => console.error('answerCallbackQuery failed:', e)),
			);
		}

		return new Response('OK');
	},

	async setTelegramWebhook(env, webhookUrl) {
		const body = {
			url: webhookUrl,
			allowed_updates: ['callback_query'],
		};
		if (env.TELEGRAM_WEBHOOK_SECRET) {
			body.secret_token = env.TELEGRAM_WEBHOOK_SECRET;
		}

		const res = await fetchWithRetry(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/setWebhook`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		});
		const data = await res.json();
		if (!res.ok || !data.ok) {
			throw new Error(`Telegram setWebhook failed ${res.status}: ${JSON.stringify(data)}`);
		}
		return data;
	},

	async getTelegramWebhookInfo(env) {
		const res = await fetchWithRetry(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/getWebhookInfo`, {
			method: 'POST',
		});
		const data = await res.json();
		if (!res.ok || !data.ok) {
			throw new Error(`Telegram getWebhookInfo failed ${res.status}: ${JSON.stringify(data)}`);
		}
		return data;
	},

	// -------------------------------------------------------------------------
	// Daily speaking sprint generation
	// -------------------------------------------------------------------------
	async generateAndSendLesson(config, env) {
		console.log(`Starting lesson for: ${config.targetLanguage}`);
		try {
			const course = getCoursePosition(config.curriculum.length);
			const lesson = config.curriculum[course.dayIndex];
			const previousLesson =
				course.elapsedDays > 0 ? config.curriculum[(course.dayIndex - 1 + config.curriculum.length) % config.curriculum.length] : null;

			const dailyPrompt = `
You are a practical speaking coach creating Day ${course.dayNumber}/14 of a repeating ${config.targetLanguage} speaking sprint.
This is cycle ${course.cycleNumber}; on later cycles, keep the same skill but use fresh examples.

Learner profile:
- Native Russian speaker and very strong English speaker.
- Current ${config.targetLanguage} level: ${config.learnerLevel}.
- The learner has only 10-15 minutes and needs a small, tangible speaking result today.
- Optimize for phrases the learner can retrieve and say, not content they merely read.

Today's lesson:
- Title: ${lesson.title}
- Concrete outcome: ${lesson.goal}
${previousLesson ? `- Retrieval review from yesterday: ${previousLesson.title}` : '- This is the first day, so establish a confident baseline instead of reviewing yesterday.'}

Create two compact sections:

1. TARGET-LANGUAGE SPEAKING DRILL
- Write only in ${config.targetLanguage}.
- Teach exactly 3-5 short, reusable core phrases.
- Include a realistic 4-6 line mini-dialogue using those phrases.
- Finish with one short "your turn" speaking challenge.
- Keep it short enough that the learner can listen and repeat it several times.
- Do not include translations, phonetic spellings, grammar explanations, or stage directions here.

2. ENGLISH COACH NOTES
- Give the day title and one-sentence purpose.
- Translate and briefly explain each core phrase.
- Give exactly one pronunciation tip tailored to a Russian native speaker who speaks excellent English.
- Explain any important local, politeness, or register nuance.
- Give one specific 3-minute spoken drill.
- Include one quick retrieval prompt from yesterday when a previous lesson exists.
- Keep the entire section concise and action-oriented. No essay.

Language style:
${config.styleInstructions}
`.trim();

			const structuredPrompt = `
You are an API that returns valid JSON only, no extra text, with exactly this schema:
{
  "${config.jsonFields.target}": "<target-language speaking drill only>",
  "${config.jsonFields.translation}": "<English coach notes, translations, and drill>"
}
Respond with JSON only.
${dailyPrompt}
`.trim();

			const geminiText = await this.callGemini(structuredPrompt, env.GEMINI_API_KEY);
			const match = geminiText.match(/\{[\s\S]*\}/);
			if (!match) throw new Error('Invalid JSON response from Gemini');
			const jsonResponse = JSON.parse(match[0]);

			const targetText = jsonResponse[config.jsonFields.target];
			const coachNotes = jsonResponse[config.jsonFields.translation];

			if (!targetText) throw new Error(`Gemini response missing ${config.jsonFields.target}`);

			const textForAudio = targetText.substring(0, 4500);
			const audioBuffer = await this.textToSpeech(textForAudio, config.voice, env.GCP_TTS_API_KEY);
			if (audioBuffer.byteLength === 0) throw new Error('Generated audio buffer is empty');

			const caption = `${config.flag} ${config.targetLanguage} Speaking Sprint - Day ${course.dayNumber}/14`;
			await this.sendAudioToTelegram(
				audioBuffer,
				caption,
				`${config.targetLanguage.toLowerCase()}_lesson.mp3`,
				env.TELEGRAM_BOT_TOKEN,
				env.TELEGRAM_CHAT_ID,
			);

			await this.sendTextToTelegram(`🗣️ ${config.targetLanguage} Speaking Drill:\n\n${textForAudio}`, env.TELEGRAM_BOT_TOKEN, env.TELEGRAM_CHAT_ID);
			if (coachNotes) {
				await this.sendTextToTelegram(`🧭 Coach Notes & Practice:\n\n${coachNotes}`, env.TELEGRAM_BOT_TOKEN, env.TELEGRAM_CHAT_ID);
			}

			console.log(`Successfully sent ${config.targetLanguage} lesson.`);
		} catch (error) {
			console.error(`Scheduled task failed for ${config.targetLanguage}:`, error);
			await this.sendErrorToTelegram(
				`Lesson for ${config.targetLanguage} failed: ${error.message}`,
				env.TELEGRAM_BOT_TOKEN,
				env.TELEGRAM_CHAT_ID,
			);
			throw error;
		}
	},

	// ---------------------------------------------------------------------------
	// Helpers
	// ---------------------------------------------------------------------------

	async callGemini(prompt, apiKey) {
		const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`;

		const res = await fetchWithRetry(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				contents: [{ parts: [{ text: prompt }] }],
				generationConfig: {
					response_mime_type: 'application/json',
				},
			}),
		});

		if (!res.ok) {
			const errText = await res.text();
			throw new Error(`Gemini API error ${res.status}: ${errText}`);
		}

		const data = await res.json();
		if (!data.candidates?.length) throw new Error('Gemini returned no candidates');

		const parts = data.candidates[0].content.parts;
		const textPart = parts.find((p) => p.text && !p.thought);
		if (!textPart) throw new Error('Gemini returned no text part in response');

		return textPart.text;
	},

	async textToSpeech(text, voiceConfig, apiKey) {
		const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
		const res = await fetchWithRetry(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				input: { text },
				voice: voiceConfig,
				audioConfig: { audioEncoding: 'MP3', speakingRate: 1.0 },
			}),
		});
		if (!res.ok) {
			const errText = await res.text();
			throw new Error(`TTS API error ${res.status}: ${errText}`);
		}
		const data = await res.json();
		if (!data.audioContent) throw new Error('No audioContent in TTS response');
		const bin = atob(data.audioContent);
		const arr = new Uint8Array(bin.length);
		for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
		return arr.buffer;
	},

	async sendAudioToTelegram(buffer, caption, filename, botToken, chatId) {
		const form = new FormData();
		form.append('chat_id', chatId);
		form.append('audio', new File([buffer], filename, { type: 'audio/mpeg' }));
		form.append('caption', caption);
		const res = await fetchWithRetry(`https://api.telegram.org/bot${botToken}/sendAudio`, { method: 'POST', body: form });
		if (!res.ok) {
			const errText = await res.text();
			throw new Error(`Telegram sendAudio error ${res.status}: ${errText}`);
		}
	},

	async sendTextToTelegram(text, botToken, chatId) {
		const res = await fetchWithRetry(`https://api.telegram.org/bot${botToken}/sendMessage`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				chat_id: chatId,
				text: text.slice(0, 4096),
			}),
		});
		if (!res.ok) {
			const errText = await res.text();
			throw new Error(`Telegram sendMessage error ${res.status}: ${errText}`);
		}
	},

	async sendErrorToTelegram(message, botToken, chatId) {
		try {
			await this.sendTextToTelegram(`❌ Lesson Worker Failed\n\n${message}`, botToken, chatId);
		} catch (e) {
			console.error('Failed to send error notification to Telegram:', e);
		}
	},
};
