import { analytics } from '../analytics';

export interface ContactDispatchPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactDispatchResult {
  success: boolean;
  refId: string;
  channel: 'api' | 'local_fallback';
  previewMode?: boolean;
  error?: string;
  code?: 'DELIVERY_FAILURE' | 'SERVICE_UNCONFIGURED' | 'VALIDATION_FAILURE' | 'SERVICE_UNAVAILABLE';
}

const CONTACT_PREVIEW_KEY = 'tatashi_preview_inquiries_v1';

export async function dispatchContactInquiry(
  payload: ContactDispatchPayload
): Promise<ContactDispatchResult> {
  const refFallback = `EP-${Math.floor(10000 + Math.random() * 90000)}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        topic: payload.topic,
        message: payload.message.trim(),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return savePreviewInquiry(payload, refFallback);
    }

    const data = (await response.json()) as {
      success?: boolean;
      refId?: string;
      error?: string;
      code?: ContactDispatchResult['code'];
    };

    if (response.ok && data.success) {
      analytics.trackContactSubmission(payload.topic, true, 'api');
      return {
        success: true,
        refId: data.refId || refFallback,
        channel: 'api',
      };
    }

    analytics.trackContactSubmission(payload.topic, false, 'api');
    return {
      success: false,
      refId: data.refId || refFallback,
      channel: 'api',
      error: data.error || 'Server delivery failed. Please email directly or use WhatsApp.',
      code: data.code || 'DELIVERY_FAILURE',
    };
  } catch {
    return savePreviewInquiry(payload, refFallback);
  }
}

function savePreviewInquiry(
  payload: ContactDispatchPayload,
  refId: string
): ContactDispatchResult {
  try {
    const raw = window.localStorage.getItem(CONTACT_PREVIEW_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const safeList = Array.isArray(list) ? list : [];
    safeList.unshift({
      refId,
      name: payload.name.trim(),
      email: payload.email.trim(),
      topic: payload.topic,
      message: payload.message.trim(),
      createdAt: new Date().toISOString(),
    });
    window.localStorage.setItem(CONTACT_PREVIEW_KEY, JSON.stringify(safeList.slice(0, 20)));
  } catch {
    // Ignore storage issues
  }

  analytics.trackContactSubmission(payload.topic, true, 'local_fallback');
  return {
    success: true,
    refId,
    channel: 'local_fallback',
    previewMode: true,
  };
}
