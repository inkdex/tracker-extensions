// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

export const genresQuery = `
query Query {
  GenreCollection
}
`;

export const tagsQuery = `
query Query {
  MediaTagCollection {
    isAdult
    name
  }
}
`;

export type Genres = {
  GenreCollection: string[];
};

export type Tags = {
  MediaTagCollection: TagsMediaTag[];
};

type TagsMediaTag = {
  isAdult: boolean;
  name: string;
};
