# Multiple Presentations — One Dataset

This is the third experiment. The same `data.json` feeds the Table and all other presentations. One shared `columns.json` is passed to both the Form and Table; it includes the aliases each package expects (`key`, `field`, and `columnName`).

## Included panes
1. Table — `json-to-dom-table` v21
2. Form — `json-to-dom-form` v13
3. Cards
4. Unordered list (`ul` / `li`)
5. Ordered list (`ol` / `li`)
6. Select
7. Datalist
8. Accordion (`details` / `summary`)
9. Menu
10. Tabs
11. Tree view
12. Description list (`dl` / `dt` / `dd`)
13. List-detail
14. Badges / category chips
15. Carousel
16. Progress indicator
17. Dialog
18. Disclosure
19. Breadcrumb

The additional presentations use JSON element templates through `@keshavsoft/json-to-tag`. Each has a small dedicated JavaScript module. JSON describes structure; JavaScript binds records and handles interaction.

## Run
The ZIP includes sibling `json-to-dom-table` v21 source at its root. From this sample folder run:

```bash
npm install
npm run dev
```

The `file:` dependencies in `package.json` assume the archive's folder layout. Adjust them if you move the sample.

## Interaction
Selecting records in the cards, lists, select, datalist, menu, tabs, tree, or list-detail pane displays the selected business object. Submitting the Form appends a record, calls `table.repaintBody({ data })`, and rebuilds the other presentations from the same data array.

## Scope
The additional panes are sample implementations, not separate NPM packages. Some are native HTML patterns (for example, `<details>` accordion). Their future packaging decision should follow after we observe whether they have reusable behavior worth extracting.

Browser runtime testing remains to be completed in the local development environment.

See `presentations/implementationMap.json` for the current behavior boundary of each pane, and `REFERENCES.md` for the pattern catalogues used during planning.
