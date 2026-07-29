import * as SimpleMarkdown from "simple-markdown";
import { colors } from "theme";

const rules = {
  ...SimpleMarkdown.defaultRules,
  strong: {
    ...SimpleMarkdown.defaultRules.strong,
    match: SimpleMarkdown.inlineRegex(/^\*([\s\S]+?)\*(?!\*)/),
  },
  em: {
    ...SimpleMarkdown.defaultRules.em,
    match: SimpleMarkdown.inlineRegex(/^_([\s\S]+?)_(?!_)/),
  },
  del: {
    ...SimpleMarkdown.defaultRules.del,
    match: SimpleMarkdown.inlineRegex(/^~([\s\S]+?)~(?!~)/),
  },
  // covers link/autolink/url matches, which all parse into type "link"
  link: {
    ...SimpleMarkdown.defaultRules.link,
    react(
      node: SimpleMarkdown.SingleASTNode,
      output: SimpleMarkdown.Output<SimpleMarkdown.ReactElements>,
      state: SimpleMarkdown.State
    ) {
      return (
        <a
          key={state.key}
          href={SimpleMarkdown.sanitizeUrl(node.target) ?? undefined}
          title={node.title}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: colors.link }}
        >
          {output(node.content, state)}
        </a>
      );
    },
  },
};

const parser = SimpleMarkdown.parserFor(rules);
const render = SimpleMarkdown.outputFor(rules, "react");

export function formatWhatsappText(text: string): React.ReactNode {
  if (!text) return text;
  const ast = parser(text, { inline: true });
  return render(ast);
}
