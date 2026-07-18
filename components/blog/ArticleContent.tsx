import { compilePostContent } from "@/lib/mdx";
import { mdxComponents } from "./mdx-components";

type ArticleContentProps = {
  content: string;
};

export default async function ArticleContent({ content }: ArticleContentProps) {
  const Content = await compilePostContent(content);

  return (
    <div className="mt-10 sm:mt-12 lg:mt-14">
      <Content components={mdxComponents} />
    </div>
  );
}
