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

import cybercheck from '@hcengineering/cybercheck'

// The survey model re-exports through its -resources package because that is
// where its Svelte components register. This plugin has no components yet, so
// it takes the contract straight from the plugin package; add the mergeIds
// through -resources when the first component lands.
export default cybercheck
