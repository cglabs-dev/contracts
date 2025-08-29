// contracts/src/index.ts

/**
 * Public contracts shared by both providers (dev/pro).
 * Do NOT put JWT/JWKS/licensing internals here.
 */

export type Layer = 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7';

export interface Capability {
    name: string;    // e.g. "shadow-mirror", "tproxy", "metadata-export", "ebpf-metadata", etc.
    layers: Layer[]; // OSI-layers feature work with
    gated?: boolean; // true = can be gated in pro by license
}

export interface ProviderInfo {
    id: string; // "core-dev" | "core-pro" (or future providers)
    version: string;
    capabilities: Capability[];
}

export interface FlowStats {
    flows: number;
    bytes: number;
    rttP95Ms?: number; // optional for OSS demos
}

// Minimal surface a provider must implement
export interface Provider {
    info(): ProviderInfo;
    start(): Promise<void>;
    stop(): Promise<void>;
    getFlowStats(): Promise<FlowStats>;
}
