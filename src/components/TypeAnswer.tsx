import React, { useRef, useState } from 'react';

const SPECIAL_LETTERS = ['ä', 'ö', 'ü', 'ß'];

interface Props {
  disabled: boolean;
  onSubmit: (text: string) => void;
}

/** Campo para escribir la respuesta, con las letras que faltan en un teclado español. */
export function TypeAnswer({ disabled, onSubmit }: Props) {
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const insert = (letter: string) => {
    const input = inputRef.current;
    const start = input?.selectionStart ?? text.length;
    const end = input?.selectionEnd ?? text.length;
    setText(text.slice(0, start) + letter + text.slice(end));
    requestAnimationFrame(() => {
      input?.focus();
      input?.setSelectionRange(start + 1, start + 1);
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!disabled && text.trim()) onSubmit(text.trim());
      }}
      className="space-y-3"
    >
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        lang="de"
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Tu respuesta en alemán"
        placeholder="Escribe en alemán"
        className="w-full h-[60px] px-4 rounded-xl border-2 border-slate-900 dark:border-slate-300 bg-white dark:bg-slate-900 text-lg font-semibold"
      />
      {!disabled && (
        <div className="flex gap-2">
          {SPECIAL_LETTERS.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => insert(letter)}
              aria-label={`Escribir ${letter}`}
              className="w-10 sm:w-12 h-[60px] rounded-xl bg-slate-200 dark:bg-slate-800 text-lg font-semibold"
            >
              {letter}
            </button>
          ))}
          <button
            type="submit"
            disabled={!text.trim()}
            className="flex-1 sm:max-w-sm h-[60px] rounded-xl bg-brand-600 text-white font-bold text-lg disabled:opacity-40"
          >
            Comprobar
          </button>
        </div>
      )}
    </form>
  );
}
