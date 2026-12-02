import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

interface Segment {
  type: 'text' | 'inline' | 'display';
  content: string;
}

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: input.slice(lastIndex, match.index),
      });
    }
    if (match[1] !== undefined) {
      segments.push({
        type: 'display',
        content: match[1].trim(),
      });
    } else if (match[2] !== undefined) {
      segments.push({
        type: 'inline',
        content: match[2].trim(),
      });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      type: 'text',
      content: input.slice(lastIndex),
    });
  }

  return segments;
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const lines = text.split('\n');

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const segments = parseMathSegments(line);
        const isPureDisplay = segments.length === 1 && segments[0].type === 'display';
        const prevLineSegments = lineIdx > 0 ? parseMathSegments(lines[lineIdx - 1]) : [];
        const prevWasDisplay =
          prevLineSegments.length === 1 && prevLineSegments[0].type === 'display';

        return (
          <React.Fragment key={lineIdx}>
            {lineIdx > 0 && !isPureDisplay && !prevWasDisplay && <br />}
            {segments.map((seg, idx) => {
              if (seg.type === 'text') {
                return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
              }
              const displayMode = seg.type === 'display';
              const html = katex.renderToString(seg.content, {
                displayMode,
                throwOnError: false,
                strict: false,
              });
              if (displayMode) {
                return (
                  <span
                    key={idx}
                    className="block my-1.5 overflow-x-auto max-w-full"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                );
              }
              return (
                <span
                  key={idx}
                  className="inline-block align-baseline max-w-full overflow-x-auto align-middle"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
              );
            })}
          </React.Fragment>
        );
      })}
    </span>
  );
};
