const YEAR_IN_MS = 1000 * 60 * 60 * 24 * 365.25;
const DEFAULT_SELECTOR = '[data-born]';
const DEFAULT_LIFESPAN_YEARS = 20;

export interface ApplyOptions {
  now?: Date;
  root?: ParentNode;
  selector?: string;
  lifespanYears?: number;
}

export interface InitOptions extends ApplyOptions {
  observe?: boolean;
}

export interface LetTimeInController {
  refresh: () => void;
  disconnect: () => void;
}

export function calculateAge(
  bornAt: Date,
  options: Pick<ApplyOptions, 'now' | 'lifespanYears'> = {}
): number {
  const now = options.now ?? new Date();
  const lifespanYears = options.lifespanYears ?? DEFAULT_LIFESPAN_YEARS;
  const elapsed = now.getTime() - bornAt.getTime();
  const normalized = elapsed / (lifespanYears * YEAR_IN_MS);

  if (!Number.isFinite(normalized)) {
    return 0;
  }

  return clamp(normalized, 0, 1);
}

export function refresh(options: ApplyOptions = {}): void {
  const root = options.root ?? document;
  const selector = options.selector ?? DEFAULT_SELECTOR;
  const now = options.now ?? new Date();
  const lifespanYears = options.lifespanYears ?? DEFAULT_LIFESPAN_YEARS;

  for (const element of queryElements(root, selector)) {
    const bornValue = element.getAttribute('data-born');
    if (!bornValue || bornValue.trim() === '') {
      continue;
    }

    if (!(element instanceof HTMLElement || element instanceof SVGElement)) {
      continue;
    }

    const bornAt = parseDate(bornValue);
    if (!bornAt) {
      continue;
    }

    const age = calculateAge(bornAt, { now, lifespanYears });
    element.style.setProperty('--age', age.toFixed(4));
  }
}

export function init(options: InitOptions = {}): LetTimeInController {
  refresh(options);

  if (!options.observe || typeof MutationObserver === 'undefined') {
    return {
      refresh: () => refresh(options),
      disconnect: () => undefined
    };
  }

  const target = resolveObservationTarget(options.root);
  let queued = false;

  const observer = new MutationObserver(() => {
    if (queued) {
      return;
    }

    queued = true;
    queueMicrotask(() => {
      queued = false;
      refresh(options);
    });
  });

  observer.observe(target, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-born']
  });

  return {
    refresh: () => refresh(options),
    disconnect: () => observer.disconnect()
  };
}

function queryElements(root: ParentNode, selector: string): Element[] {
  const elements = Array.from(root.querySelectorAll(selector));

  if (root instanceof Element && root.matches(selector)) {
    return [root, ...elements];
  }

  return elements;
}

function resolveObservationTarget(root: ParentNode | undefined): Node {
  if (!root || root instanceof Document) {
    return document.documentElement;
  }

  return root as Node;
}

function parseDate(value: string): Date | null {
  const numeric = Number(value);
  if (Number.isFinite(numeric)) {
    const timestamp = Math.abs(numeric) < 1e12 ? numeric * 1000 : numeric;
    const fromNumber = new Date(timestamp);
    if (!Number.isNaN(fromNumber.getTime())) {
      return fromNumber;
    }
  }

  const fromDate = new Date(value);
  if (Number.isNaN(fromDate.getTime())) {
    return null;
  }

  return fromDate;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
