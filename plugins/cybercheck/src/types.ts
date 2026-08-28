//
// Copyright © 2026 CultureReset
//
// Licensed under the Eclipse Public License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License. You may
// obtain a copy of the License at https://www.eclipse.org/legal/epl-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
//
// See the License for the specific language governing permissions and
// limitations under the License.
//

import { type AttachedDoc, type Doc, type Ref, type Timestamp } from '@hcengineering/core'

/** @public */
export interface Business extends Doc {
  name: string
  slug: string
  industry?: string
  isActive: boolean
}

// Lower wins. An owner saying a thing outranks a scrape of the same thing, so a
// nightly import can never quietly overwrite what the owner typed this morning.
/** @public */
export const AUTHORITY = {
  owner: 1,
  staff: 2,
  pos: 3,
  booking: 4,
  connector: 5,
  website: 6,
  directory: 7,
  scrape: 8,
  inference: 9
} as const

/** @public */
export type AuthoritySource = keyof typeof AUTHORITY

// The value of record for one key, for one business. Everything downstream —
// the public profile, every connected app, the phone — is a copy of this, and
// a copy that disagrees is drift to be repaired rather than a second opinion.
/** @public */
export interface CanonicalFact extends AttachedDoc {
  business: Ref<Business>
  key: string
  value: string
  valueHash: string
  source: AuthoritySource
  effectiveFrom: Timestamp
  effectiveTo?: Timestamp
}

/** @public */
export type ChannelKind = 'device' | 'api' | 'browser'

// One place a business's values live outside this platform: their Facebook
// page, their POS, their booking site. A channel is not an integration — it is
// a destination that may or may not be reachable by API, which is why the
// device kind exists at all.
/** @public */
export interface Channel extends Doc {
  business: Ref<Business>
  name: string
  kind: ChannelKind
  // For kind 'device': the Android package driven on the plugged-in handset.
  androidPackage?: string
  // Which canonical keys this channel is able to carry. A key absent here is
  // never pushed to this channel, however loudly it changes.
  carries: string[]
  isLoggedIn: boolean
}

/** @public */
export type StepVerb = 'open' | 'tap' | 'type' | 'read' | 'expect' | 'wait'

// A single instruction against a screen. Deliberately not ADB: an appmap is
// written in steps so the same script survives the executor being swapped from
// a simulator to a real handset to a cloud device farm.
/** @public */
export interface Step {
  verb: StepVerb
  target?: string
  into?: string
  value?: string
}

// How one channel writes and reads one canonical key. This is the script a
// business would otherwise perform by hand, once per app, forever.
/** @public */
export interface AppMap extends AttachedDoc {
  channel: Ref<Channel>
  key: string
  write: Step[]
  read: Step[]
  isActive: boolean
}

/** @public */
export type PushState = 'queued' | 'running' | 'verified' | 'drifted' | 'failed'

// One attempt to make a channel agree with the canonical value.
//
// `observedHash` is the point: the push is not finished when the taps finish,
// it is finished when the value has been read back off the screen and matches.
// Anything else is drift, and drift opens a repair item rather than reporting
// success.
/** @public */
export interface PushRun extends AttachedDoc {
  business: Ref<Business>
  channel: Ref<Channel>
  key: string
  state: PushState
  expectedHash: string
  observedHash?: string
  screenshot?: string
  error?: string
  startedAt: Timestamp
  finishedAt?: Timestamp
}

// Raised when a channel could not be made to agree — usually because the app's
// UI moved under the appmap. Carries the screen it failed on, so the fix is
// re-recording one step rather than re-deriving what happened.
/** @public */
export interface RepairItem extends AttachedDoc {
  business: Ref<Business>
  channel: Ref<Channel>
  push: Ref<PushRun>
  key: string
  reason: string
  screenshot?: string
  isResolved: boolean
}
