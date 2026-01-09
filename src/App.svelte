<script lang="ts">
  import { Check } from '@lucide/svelte';
  import { spin } from './lib/transitions.svelte';
  import { cn } from './lib/utils';

  const textToWrite = 'Softhouse: we code the future';
  // const textToWrite = 'banana';
  const textToWriteWords = textToWrite.split(/\s+/);
  let activeWord = $state(textToWriteWords.at(0)!);
  let remainingWord = $state(textToWriteWords.at(0)!);
  let remainingWords = $state(textToWriteWords.slice(1));
  let writtenWord = $state('');
  let wordIndex = $state(0);
  let correctType = $state(true);
  let finished = $state(false);

  let writtenWords = $derived(textToWriteWords.slice(0, wordIndex));

  let cursorElement = $state<HTMLDivElement | null>(null);
  let cursorPosition = $state({ x: 0, y: 0 });
  let cursorHeight = $state(0);

  let inputElement: HTMLInputElement;

  $effect(() => {
    inputElement.focus();
  });

  $effect(() => {
    if (!cursorElement) return;
    writtenWord;
    const { x, y, height } = cursorElement?.getBoundingClientRect();
    cursorPosition = { x, y };
    cursorHeight = height;
  });

  $effect(() => {
    if (writtenWord === activeWord + ' ') {
      wordIndex += 1;
      writtenWord = '';
      activeWord = remainingWords.at(0)!;
      remainingWord = remainingWords.at(0)!;
      remainingWords.shift();
    } else if (writtenWord === activeWord && remainingWords.length === 0) {
      finished = true;
      writtenWord = '';
      remainingWord = '';
      wordIndex += 1;
      remainingWords.shift();
    } else {
      let correctLetters = 0;
      writtenWord.split('').forEach((char, index) => {
        if (activeWord.charAt(index) === char) {
          correctLetters += 1;
        }
      });
      correctType = correctLetters === writtenWord.length;
    }
  });
</script>

<div
  style={`transform: 
            translateX(${cursorPosition.x}px)
            translateY(${cursorPosition.y + 24}px);
          height: ${cursorHeight}px;`}
  class="w-0.75 absolute transition-transform left-0 top-0 bg-[#DC823C]"
></div>
<div class="flex h-full justify-center items-center font-mono">
  <div
    class={cn(
      ' p-2 rounded-md border flex items-center text-4xl bg-gray-800',
      finished ? 'border-[#DC823C]' : 'border-white'
    )}
  >
    <div class="flex flex-col gap-1 p-2">
      <span class="flex whitespace-pre tracking-[0.015em]">
        {#each writtenWords as word, i}
          <span class="text-neutral-500">{word}</span>
          {#if !finished || i < writtenWords.length - 1}
            <span>&nbsp;</span>
          {/if}
        {/each}
        <!-- User input and cursor -->
        <span
          class={cn('relative', correctType ? 'text-white' : 'text-red-700')}
        >
          {remainingWord.slice(0, writtenWord.length)}{#if !finished}
            <div
              bind:this={cursorElement}
              class="w-0.5 h-full absolute opacity-0 right-0 bottom-0"
            ></div>
          {/if}
        </span>
        <!-- Rest of the current word -->
        <span class="text-neutral-500">
          {remainingWord.slice(writtenWord.length, remainingWord.length)}
        </span>
        <!-- User input 'overflow' -->
        <span class="text-red-700">
          {writtenWord.slice(activeWord.length, writtenWord.length)}
        </span>
        {#if remainingWords.length > 0}
          <span>&nbsp;</span>
        {/if}
        {#each remainingWords as word, i}
          <span class="text-neutral-500">{word}</span>
          {#if i !== remainingWords.length - 1}
            <span>&nbsp;</span>
          {/if}
        {/each}
      </span>
    </div>
    <div class="flex justify-center items-center w-6 text-green-500">
      {#if finished}
        <span in:spin={{ duration: 400 }}>
          <Check />
        </span>
      {/if}
    </div>
  </div>
</div>

<input
  disabled={finished}
  bind:this={inputElement}
  bind:value={writtenWord}
  onblur={() => inputElement.focus()}
  class="absolute pointer-events-none opacity-0"
  placeholder="Type here..."
/>

<svelte:window onfocus={() => inputElement.focus()} />

<style>
</style>
