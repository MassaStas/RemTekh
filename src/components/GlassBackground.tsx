export function GlassBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #edf2fd 0%, #f7f3ec 52%, #e8effc 100%)",
      }}
    >
      <div className="animate-drift absolute -top-32 -left-24 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(228,87,30,0.32),transparent_65%)] blur-2xl" />
      <div className="animate-drift absolute -top-24 right-[-10rem] size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(64,96,205,0.3),transparent_65%)] blur-2xl [animation-delay:-8s] [animation-duration:28s]" />
      <div className="animate-drift absolute bottom-[-14rem] left-[26%] size-[42rem] rounded-full bg-[radial-gradient(circle,rgba(255,178,92,0.26),transparent_65%)] blur-2xl [animation-delay:-14s] [animation-duration:32s]" />
      <div className="animate-drift absolute bottom-[-10rem] left-[-8rem] size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2),transparent_65%)] blur-2xl [animation-delay:-4s] [animation-duration:26s]" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
