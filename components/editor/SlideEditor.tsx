'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExt from '@tiptap/extension-image';
import { useEffect } from 'react';

export default function SlideEditor({
  content,
  onUpdate,
}: {
  content: any;
  onUpdate: (json: any) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit, ImageExt],
    content: content || { type: 'doc', content: [] },
    onUpdate: ({ editor }) => {
      onUpdate(editor.getJSON());
    },
    editorProps: {
      attributes: {
        class:
          'prose lg:prose-lg max-w-none min-h-[280px] focus:outline-none',
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    editor.commands.setContent(content || { type: 'doc', content: [] }, false);
  }, [content, editor]);

  return <EditorContent editor={editor} />;
}
