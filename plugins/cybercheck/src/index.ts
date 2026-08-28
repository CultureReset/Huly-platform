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

import { type Class, type Doc, type Ref, type Space } from '@hcengineering/core'
import { plugin, type Asset, type IntlString, type Plugin } from '@hcengineering/platform'
import { type AnyComponent } from '@hcengineering/ui'
import { type Viewlet } from '@hcengineering/view'
import { type AppMap, type Business, type CanonicalFact, type Channel, type PushRun, type RepairItem } from './types'

export * from './types'

export const cybercheckId = 'cybercheck' as Plugin

const cybercheck = plugin(cybercheckId, {
  class: {
    Business: '' as Ref<Class<Business>>,
    CanonicalFact: '' as Ref<Class<CanonicalFact>>,
    Channel: '' as Ref<Class<Channel>>,
    AppMap: '' as Ref<Class<AppMap>>,
    PushRun: '' as Ref<Class<PushRun>>,
    RepairItem: '' as Ref<Class<RepairItem>>
  },
  icon: {
    Application: '' as Asset,
    Business: '' as Asset,
    CanonicalFact: '' as Asset,
    Channel: '' as Asset,
    Device: '' as Asset,
    AppMap: '' as Asset,
    PushRun: '' as Asset,
    RepairItem: '' as Asset,
    Verified: '' as Asset,
    Drifted: '' as Asset
  },
  space: {
    Cybercheck: '' as Ref<Space>
  },
  app: {
    Cybercheck: '' as Ref<Doc>
  },
  string: {
    Application: '' as IntlString,
    Business: '' as IntlString,
    Businesses: '' as IntlString,
    Slug: '' as IntlString,
    Industry: '' as IntlString,
    IsActive: '' as IntlString,
    CanonicalFact: '' as IntlString,
    CanonicalFacts: '' as IntlString,
    Key: '' as IntlString,
    Value: '' as IntlString,
    Source: '' as IntlString,
    EffectiveFrom: '' as IntlString,
    EffectiveTo: '' as IntlString,
    Channel: '' as IntlString,
    Channels: '' as IntlString,
    ChannelKind: '' as IntlString,
    AndroidPackage: '' as IntlString,
    Carries: '' as IntlString,
    IsLoggedIn: '' as IntlString,
    AppMap: '' as IntlString,
    AppMaps: '' as IntlString,
    Write: '' as IntlString,
    Read: '' as IntlString,
    PushRun: '' as IntlString,
    PushRuns: '' as IntlString,
    State: '' as IntlString,
    ExpectedHash: '' as IntlString,
    ObservedHash: '' as IntlString,
    Screenshot: '' as IntlString,
    RepairItem: '' as IntlString,
    RepairItems: '' as IntlString,
    Reason: '' as IntlString,
    IsResolved: '' as IntlString,
    ConfigLabel: '' as IntlString,
    ConfigDescription: '' as IntlString
  },
  component: {
    BusinessPresenter: '' as AnyComponent,
    ChannelPresenter: '' as AnyComponent,
    CanonicalFactPresenter: '' as AnyComponent,
    PushRunPresenter: '' as AnyComponent,
    RepairQueue: '' as AnyComponent
  },
  viewlet: {
    TableBusiness: '' as Ref<Viewlet>,
    TableChannel: '' as Ref<Viewlet>,
    TableRepairItem: '' as Ref<Viewlet>
  }
})

export default cybercheck
