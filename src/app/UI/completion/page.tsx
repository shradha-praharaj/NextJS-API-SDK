'use client'

import React from "react";

const CompletionPage = () => {
  const [prompt, setPrompt] = React.useState("");
  const [completion, setCompletion] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  //  Define the submit handler function
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setPrompt("");
    try {
      const response = await fetch("/api/completion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unknown error");
      }
      setCompletion(data.text);
    } catch (error) {
      console.error("Error fetching completion:", error);
      setError("Failed to fetch completion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col w-full max-w-md py-25 mx-auto stretch'>
      {loading ? (
        // Design a loading using tailwind css
        <div className='flex items-center justify-center py-4'>
          <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500'></div>
        </div>
      ) : completion ? (
        <div className='border-t border-zinc-300 pt-4'>
          <p className='text-sm text-zinc-500'>Completion:</p>
          <div className='whitespace-pre-wrap'>{completion}</div>
        </div>
      ) : (
        <div className='text-red-500'>{error}</div>
      )}
      {/* Display area for completion use the Tailwind classes form should be bottom of the page */}
      <form
        className='fixed bottom-0 w-full max-w-md mx-auto left-0 right-0 p-5 dark:bg-zinc-800 bg-zinc-50 shadow-lg rounded-t-lg'
        onSubmit={handleSubmit}
      >
        <div className='flex gap-2'>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className='rounded-lg flex-1 dark:bg-zinc-800 border-zinc-300 p-2'
            placeholder='Type your prompt here...'
          />
          <button
            className='bg-blue-500 max-h-10 rounded cursor-pointer transition text-white p-2 mt-2'
            type='submit'
            disabled={loading}
          >
            Generate
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompletionPage;
