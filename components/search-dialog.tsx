"use client";

import { useMemo, useState } from "react";
import { useDocsSearch } from "fumadocs-core/search/client";
import { useI18n } from "fumadocs-ui/contexts/i18n";
import type { SearchLink, SharedProps, TagItem } from "fumadocs-ui/contexts/search";
import {
  SearchDialog as Dialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  TagsList,
  TagsListItem,
} from "fumadocs-ui/components/dialog/search";

interface SearchDialogProps extends SharedProps {
  links?: SearchLink[];
  tags?: TagItem[];
  allowClear?: boolean;
}

// The ⌘K search dialog, with the tag row inside the dialog box. The default
// dialog in fumadocs-ui 15.8 renders its footer next to the dialog content,
// and the dialog root renders no element of its own, so the tag row landed at
// the top of every page while the dialog was closed. Fumadocs 17 puts the
// footer inside the content, as here; this component can go on that upgrade.
export function SearchDialog({
  links = [],
  tags = [],
  allowClear = false,
  ...props
}: SearchDialogProps) {
  const { locale } = useI18n();
  const [tag, setTag] = useState<string | undefined>();
  const { search, setSearch, query } = useDocsSearch({ type: "fetch", locale, tag });
  const defaultItems = useMemo(
    () =>
      links.length === 0
        ? null
        : links.map(([name, url]) => ({ type: "page" as const, id: name, content: name, url })),
    [links],
  );

  return (
    <Dialog search={search} onSearchChange={setSearch} isLoading={query.isLoading} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={query.data !== "empty" ? query.data : defaultItems} />
        {tags.length > 0 && (
          <SearchDialogFooter>
            <TagsList tag={tag} onTagChange={setTag} allowClear={allowClear}>
              {tags.map((item) => (
                <TagsListItem key={item.value} value={item.value}>
                  {item.name}
                </TagsListItem>
              ))}
            </TagsList>
          </SearchDialogFooter>
        )}
      </SearchDialogContent>
    </Dialog>
  );
}
