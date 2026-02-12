import { ItemResponse, ResponseMap } from '@/lib/types/assessment';

export function normalizeResponses(input: unknown): ResponseMap {
  if (!input) return {};

  if (Array.isArray(input)) {
    return input.reduce<ResponseMap>((acc, entry) => {
      const response = entry as Partial<ItemResponse>;
      if (response?.itemId && typeof response.value === 'number') {
        acc[response.itemId] = {
          itemId: response.itemId,
          value: response.value as ItemResponse['value'],
          timestamp: typeof response.timestamp === 'number' ? response.timestamp : Date.now(),
        };
      }
      return acc;
    }, {});
  }

  if (typeof input === 'object') {
    const map = input as Record<string, unknown>;

    const looksLikeItemResponseMap = Object.values(map).every(
      (value) =>
        typeof value === 'object' &&
        value !== null &&
        'itemId' in (value as object) &&
        'value' in (value as object)
    );

    if (looksLikeItemResponseMap) {
      const result: ResponseMap = {};
      for (const [key, value] of Object.entries(map)) {
        const response = value as Partial<ItemResponse>;
        if (response.itemId && typeof response.value === 'number') {
          result[key] = {
            itemId: response.itemId,
            value: response.value as ItemResponse['value'],
            timestamp: typeof response.timestamp === 'number' ? response.timestamp : Date.now(),
          };
        }
      }
      return result;
    }

    const result: ResponseMap = {};
    for (const [itemId, value] of Object.entries(map)) {
      if (typeof value === 'number') {
        result[itemId] = {
          itemId,
          value: value as ItemResponse['value'],
          timestamp: Date.now(),
        };
      }
    }
    return result;
  }

  return {};
}

export function responseMapToArray(responseMap: ResponseMap): ItemResponse[] {
  return Object.values(responseMap).sort((a, b) => a.timestamp - b.timestamp);
}
