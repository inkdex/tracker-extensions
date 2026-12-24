// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Form } from "@paperback/types";
import { type SettingsFormProviding } from "@paperback/types";

import { SettingsForm } from "./form";

export class SettingsFormImplementation implements SettingsFormProviding {
  async getSettingsForm(): Promise<Form> {
    return new SettingsForm();
  }
}
