"use client";

import { $getRoot, EditorState, ParagraphNode, TextNode } from "lexical";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { ListNode, ListItemNode } from "@lexical/list";

import {
  InitialConfigType,
  LexicalComposer,
} from "@lexical/react/LexicalComposer";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";

import { TooltipProvider } from "@/components/ui/tooltip";

import { editorTheme } from "@/components/editor/themes/editor-theme";
import { ContentEditable } from "@/components/editor/editor-ui/content-editable";

import { ToolbarPlugin } from "@/components/editor/plugins/toolbar/toolbar-plugin";
import { BlockFormatDropDown } from "../editor/plugins/toolbar/block-format-toolbar-plugin";
import { FormatParagraph } from "../editor/plugins/toolbar/block-format/format-paragraph";
import { FormatNumberedList } from "../editor/plugins/toolbar/block-format/format-numbered-list";
import { FormatHeading } from "../editor/plugins/toolbar/block-format/format-heading";
import { FormatCheckList } from "../editor/plugins/toolbar/block-format/format-check-list";
import { FormatBulletedList } from "../editor/plugins/toolbar/block-format/format-bulleted-list";
import { FormatQuote } from "../editor/plugins/toolbar/block-format/format-quote";
import { FontFormatToolbarPlugin } from "../editor/plugins/toolbar/font-format-toolbar-plugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { $generateHtmlFromNodes, $generateNodesFromDOM } from "@lexical/html";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect, useState } from "react";

const editorConfig: InitialConfigType = {
  namespace: "Editor",
  theme: editorTheme,
  nodes: [
    HeadingNode,
    ParagraphNode,
    TextNode,
    QuoteNode,
    ListNode,
    ListItemNode,
  ],
  onError: (error: Error) => {
    console.error(error);
  },
};

interface TextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function TextEditor({ onChange, value }: TextEditorProps) {
  return (
    <div className="w-full overflow-hidden rounded-lg border">
      <LexicalComposer initialConfig={editorConfig}>
        <TooltipProvider>
          <Plugins onChange={onChange} initialHTML={value} />
        </TooltipProvider>
      </LexicalComposer>
    </div>
  );
}

const placeholder = "Start typing...";

interface PluginsProps {
  onChange: (value: string) => void;
  initialHTML?: string;
}

export function Plugins({ onChange, initialHTML }: PluginsProps) {
  const [editor] = useLexicalComposerContext();
  const [isEdited, setIsEdited] = useState(false);

  useEffect(() => {
    if (!initialHTML || isEdited) return;

    editor.update(() => {
      const parser = new DOMParser();
      const dom = parser.parseFromString(initialHTML, "text/html");
      const nodes = $generateNodesFromDOM(editor, dom);
      const root = $getRoot();

      root.clear();
      root.append(...nodes);

      setIsEdited(true);
    });
  }, [editor, initialHTML]);

  const handleChange = (editorState: EditorState) => {
    editorState.read(() => {
      const html = $generateHtmlFromNodes(editor, null);
      onChange(html);
    });
  };

  return (
    <div className="relative">
      {/* toolbar plugins */}
      <ToolbarPlugin>
        {() => (
          <div className="vertical-align-middle sticky top-0 z-10 flex gap-3 overflow-auto border-b p-3">
            <BlockFormatDropDown>
              <FormatParagraph />
              <FormatHeading levels={["h1", "h2", "h3"]} />
              <FormatNumberedList />
              <FormatBulletedList />
              <FormatCheckList />
              <FormatQuote />
            </BlockFormatDropDown>

            <div className="flex gap-2">
              <FontFormatToolbarPlugin format="bold" />
              <FontFormatToolbarPlugin format="italic" />
              <FontFormatToolbarPlugin format="underline" />
              <FontFormatToolbarPlugin format="strikethrough" />
            </div>
          </div>
        )}
      </ToolbarPlugin>

      <div className="relative">
        <RichTextPlugin
          contentEditable={
            <div>
              <ContentEditable
                placeholder={placeholder}
                className="ContentEditable__root relative block min-h-72 overflow-auto px-8 py-4 focus:outline-none h-72"
              />
            </div>
          }
          ErrorBoundary={LexicalErrorBoundary}
        />
        <ListPlugin />
        <CheckListPlugin />
        <OnChangePlugin onChange={handleChange} />
      </div>
    </div>
  );
}
