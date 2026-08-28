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

import { IndexKind, type Domain, type Ref, type Timestamp } from '@hcengineering/core'
import {
  ArrOf,
  Index,
  Model,
  Prop,
  TypeBoolean,
  TypeRecord,
  TypeRef,
  TypeString,
  TypeTimestamp,
  UX
} from '@hcengineering/model'
import core, { TAttachedDoc, TDoc } from '@hcengineering/model-core'
import {
  type AppMap,
  type AuthoritySource,
  type Business,
  type CanonicalFact,
  type Channel,
  type ChannelKind,
  type PushRun,
  type PushState,
  type RepairItem,
  type Step
} from '@hcengineering/cybercheck'
import cybercheck from './plugin'

// One domain for the lot. Every class here is read together — a repair item is
// never looked at without the push run and the channel that produced it — and
// splitting them would buy nothing but joins.
export const DOMAIN_CYBERCHECK = 'cybercheck' as Domain

@Model(cybercheck.class.Business, core.class.Doc, DOMAIN_CYBERCHECK)
@UX(cybercheck.string.Business, cybercheck.icon.Business, 'BIZ', 'name', undefined, cybercheck.string.Businesses)
export class TBusiness extends TDoc implements Business {
  @Prop(TypeString(), cybercheck.string.Business)
  @Index(IndexKind.FullText)
    name!: string

  // Indexed because it is the handle every public surface resolves by, and
  // unique in practice — two businesses on one slug is a bug, not a state.
  @Prop(TypeString(), cybercheck.string.Slug)
  @Index(IndexKind.Indexed)
    slug!: string

  @Prop(TypeString(), cybercheck.string.Industry)
    industry?: string

  @Prop(TypeBoolean(), cybercheck.string.IsActive)
    isActive!: boolean
}

@Model(cybercheck.class.CanonicalFact, core.class.AttachedDoc, DOMAIN_CYBERCHECK)
@UX(cybercheck.string.CanonicalFact, cybercheck.icon.CanonicalFact, 'FACT', 'key', undefined, cybercheck.string.CanonicalFacts)
export class TCanonicalFact extends TAttachedDoc implements CanonicalFact {
  @Prop(TypeRef(cybercheck.class.Business), cybercheck.string.Business)
    business!: Ref<Business>

  @Prop(TypeString(), cybercheck.string.Key)
  @Index(IndexKind.Indexed)
    key!: string

  @Prop(TypeString(), cybercheck.string.Value)
    value!: string

  // Stored rather than computed so a push can be verified against the value as
  // it was when the push was queued, not as it is now.
  @Prop(TypeString(), cybercheck.string.Value)
    valueHash!: string

  @Prop(TypeString(), cybercheck.string.Source)
    source!: AuthoritySource

  // Facts are closed, never deleted: effectiveTo is set and a new row opens.
  // What the hours were in July is the answer to a chargeback in August.
  @Prop(TypeTimestamp(), cybercheck.string.EffectiveFrom)
    effectiveFrom!: Timestamp

  @Prop(TypeTimestamp(), cybercheck.string.EffectiveTo)
    effectiveTo?: Timestamp
}

@Model(cybercheck.class.Channel, core.class.Doc, DOMAIN_CYBERCHECK)
@UX(cybercheck.string.Channel, cybercheck.icon.Channel, 'CHAN', 'name', undefined, cybercheck.string.Channels)
export class TChannel extends TDoc implements Channel {
  @Prop(TypeRef(cybercheck.class.Business), cybercheck.string.Business)
    business!: Ref<Business>

  @Prop(TypeString(), cybercheck.string.Channel)
  @Index(IndexKind.FullText)
    name!: string

  @Prop(TypeString(), cybercheck.string.ChannelKind)
    kind!: ChannelKind

  @Prop(TypeString(), cybercheck.string.AndroidPackage)
    androidPackage?: string

  // Fan-out reads this and nothing else to decide where a changed value goes.
  @Prop(ArrOf(TypeString()), cybercheck.string.Carries)
    carries!: string[]

  @Prop(TypeBoolean(), cybercheck.string.IsLoggedIn)
    isLoggedIn!: boolean
}

@Model(cybercheck.class.AppMap, core.class.AttachedDoc, DOMAIN_CYBERCHECK)
@UX(cybercheck.string.AppMap, cybercheck.icon.AppMap, 'MAP', 'key', undefined, cybercheck.string.AppMaps)
export class TAppMap extends TAttachedDoc implements AppMap {
  @Prop(TypeRef(cybercheck.class.Channel), cybercheck.string.Channel)
    channel!: Ref<Channel>

  @Prop(TypeString(), cybercheck.string.Key)
  @Index(IndexKind.Indexed)
    key!: string

  @Prop(ArrOf(TypeRecord()), cybercheck.string.Write)
    write!: Step[]

  @Prop(ArrOf(TypeRecord()), cybercheck.string.Read)
    read!: Step[]

  @Prop(TypeBoolean(), cybercheck.string.IsActive)
    isActive!: boolean
}

@Model(cybercheck.class.PushRun, core.class.AttachedDoc, DOMAIN_CYBERCHECK)
@UX(cybercheck.string.PushRun, cybercheck.icon.PushRun, 'PUSH', 'key', undefined, cybercheck.string.PushRuns)
export class TPushRun extends TAttachedDoc implements PushRun {
  @Prop(TypeRef(cybercheck.class.Business), cybercheck.string.Business)
    business!: Ref<Business>

  @Prop(TypeRef(cybercheck.class.Channel), cybercheck.string.Channel)
    channel!: Ref<Channel>

  @Prop(TypeString(), cybercheck.string.Key)
    key!: string

  @Prop(TypeString(), cybercheck.string.State)
  @Index(IndexKind.Indexed)
    state!: PushState

  @Prop(TypeString(), cybercheck.string.ExpectedHash)
    expectedHash!: string

  // Absent until the value has been read back off the screen. A run without
  // one has not succeeded, whatever the taps reported.
  @Prop(TypeString(), cybercheck.string.ObservedHash)
    observedHash?: string

  @Prop(TypeString(), cybercheck.string.Screenshot)
    screenshot?: string

  @Prop(TypeString(), cybercheck.string.Reason)
    error?: string

  @Prop(TypeTimestamp(), cybercheck.string.EffectiveFrom)
    startedAt!: Timestamp

  @Prop(TypeTimestamp(), cybercheck.string.EffectiveTo)
    finishedAt?: Timestamp
}

@Model(cybercheck.class.RepairItem, core.class.AttachedDoc, DOMAIN_CYBERCHECK)
@UX(cybercheck.string.RepairItem, cybercheck.icon.RepairItem, 'FIX', 'reason', undefined, cybercheck.string.RepairItems)
export class TRepairItem extends TAttachedDoc implements RepairItem {
  @Prop(TypeRef(cybercheck.class.Business), cybercheck.string.Business)
    business!: Ref<Business>

  @Prop(TypeRef(cybercheck.class.Channel), cybercheck.string.Channel)
    channel!: Ref<Channel>

  @Prop(TypeRef(cybercheck.class.PushRun), cybercheck.string.PushRun)
    push!: Ref<PushRun>

  @Prop(TypeString(), cybercheck.string.Key)
    key!: string

  @Prop(TypeString(), cybercheck.string.Reason)
    reason!: string

  // The screen it died on. Without this, fixing a moved button means
  // reproducing the failure by hand first.
  @Prop(TypeString(), cybercheck.string.Screenshot)
    screenshot?: string

  @Prop(TypeBoolean(), cybercheck.string.IsResolved)
  @Index(IndexKind.Indexed)
    isResolved!: boolean
}
