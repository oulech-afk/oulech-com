import { compile, run } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import type { ComponentType } from "react";
import type { MDXComponents } from "mdx/types";

export async function compilePostContent(source: string) {
  const compiled = await compile(source, {
    outputFormat: "function-body",
  });

  const { default: MDXContent } = await run(String(compiled), {
    ...runtime,
    baseUrl: import.meta.url,
  });

  return MDXContent as ComponentType<{ components?: MDXComponents }>;
}
