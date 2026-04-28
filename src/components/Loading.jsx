function Loading() {
  return (
    <div className="h-screen flex items-center justify-center bg-white">
      <p className="text-4xl font-semibold">
        Loading
        <span className="inline-block animate-bounce [animation-delay:0ms]" >.</span>
        <span className="inline-block animate-bounce [animation-delay:150ms]">.</span>
        <span className="inline-block animate-bounce [animation-delay:300ms]">.</span>
      </p>
    </div>
  );
}

export default Loading;
      
