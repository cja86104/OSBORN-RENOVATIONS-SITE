/**
 * True only for `npm run build:review`, the local build that adds the navigation review page.
 * Read by the route table and the build config in Node; never by browser code.
 */
export const IS_REVIEW_BUILD: boolean = process.env.OSBORN_REVIEW_BUILD === "1";
