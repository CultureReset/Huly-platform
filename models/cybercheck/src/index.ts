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

import { AccountRole } from '@hcengineering/core'
import { type Builder } from '@hcengineering/model'
import core from '@hcengineering/model-core'
import view, { type Viewlet } from '@hcengineering/model-view'
import workbench from '@hcengineering/model-workbench'
import { cybercheckId } from '@hcengineering/cybercheck'
import { TAppMap, TBusiness, TCanonicalFact, TChannel, TPushRun, TRepairItem } from './types'
import cybercheck from './plugin'

export { cybercheckId } from '@hcengineering/cybercheck'
export default cybercheck
export * from './types'

export function createModel (builder: Builder): void {
  builder.createModel(TBusiness, TCanonicalFact, TChannel, TAppMap, TPushRun, TRepairItem)

  // One application in the workbench, three specials inside it.
  //
  // Not one app per class. A business owner does not think in Businesses,
  // Channels and Repair Items — they think "my stuff", "where it goes", "what
  // broke" — and every class that earns its own sidebar entry is a step back
  // toward a menu of tables.
  builder.createDoc(
    workbench.class.Application,
    core.space.Model,
    {
      label: cybercheck.string.Application,
      icon: cybercheck.icon.Application,
      alias: cybercheckId,
      accessLevel: AccountRole.User,
      hidden: false,
      navigatorModel: {
        spaces: [],
        specials: [
          {
            id: 'businesses',
            label: cybercheck.string.Businesses,
            icon: cybercheck.icon.Business,
            component: workbench.component.SpecialView,
            componentProps: {
              _class: cybercheck.class.Business,
              icon: cybercheck.icon.Business,
              label: cybercheck.string.Businesses
            }
          },
          {
            id: 'channels',
            label: cybercheck.string.Channels,
            icon: cybercheck.icon.Channel,
            component: workbench.component.SpecialView,
            componentProps: {
              _class: cybercheck.class.Channel,
              icon: cybercheck.icon.Channel,
              label: cybercheck.string.Channels
            }
          },
          {
            // The queue is the product's honesty. A push that could not be
            // verified lands here instead of being reported as done, so this
            // list is where a drifting integration becomes visible.
            id: 'repair',
            label: cybercheck.string.RepairItems,
            icon: cybercheck.icon.RepairItem,
            component: workbench.component.SpecialView,
            componentProps: {
              _class: cybercheck.class.RepairItem,
              icon: cybercheck.icon.RepairItem,
              label: cybercheck.string.RepairItems
            }
          }
        ]
      }
    },
    cybercheck.app.Cybercheck
  )

  builder.createDoc<Viewlet>(
    view.class.Viewlet,
    core.space.Model,
    {
      attachTo: cybercheck.class.Business,
      descriptor: view.viewlet.Table,
      config: ['', 'slug', 'industry', 'isActive', 'modifiedOn']
    },
    cybercheck.viewlet.TableBusiness
  )

  builder.createDoc<Viewlet>(
    view.class.Viewlet,
    core.space.Model,
    {
      attachTo: cybercheck.class.Channel,
      descriptor: view.viewlet.Table,
      config: ['', 'kind', 'androidPackage', 'carries', 'isLoggedIn', 'modifiedOn']
    },
    cybercheck.viewlet.TableChannel
  )

  builder.createDoc<Viewlet>(
    view.class.Viewlet,
    core.space.Model,
    {
      attachTo: cybercheck.class.RepairItem,
      descriptor: view.viewlet.Table,
      config: ['', 'channel', 'key', 'reason', 'isResolved', 'modifiedOn']
    },
    cybercheck.viewlet.TableRepairItem
  )
}
