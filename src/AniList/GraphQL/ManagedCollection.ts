// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { TitleViewMedia } from "./TitleView";

export const managedCollectionQuery = `
query MediaListCollection(
  $userId: Int
  $chunk: Int
) {
  MediaListCollection(
    userId: $userId
    type: MANGA
    chunk: $chunk
    perChunk: 500
  ) {
    lists {
      name
      isCustomList
      entries {
        media {
          averageScore
          bannerImage
          coverImage {
            extraLarge
            large
            medium
          }
          description
          format
          genres
          id
          isAdult
          staff {
            edges {
              node {
                name {
                  full
                }
              }
              role
            }
          }
          status
          tags {
            id
            name
          }
          title {
            english
            native
            romaji
          }
          synonyms
        }
      }
    }
    hasNextChunk
  }
}
`;

export type ManagedCollectionQueryVariables = {
  userId: number;
  chunk: number;
};

export type ManagedCollectionMedia = {
  MediaListCollection: ManagedCollectionsMediaListCollection;
};

export type ManagedCollectionsMediaListCollection = {
  hasNextChunk: boolean;
  lists: ManagedCollectionsLists[];
};

export type ManagedCollectionsLists = {
  name: string;
  isCustomList: boolean;
  entries: ManagedCollectionsEntries[];
};

export type ManagedCollectionsEntries = {
  media: TitleViewMedia;
};
