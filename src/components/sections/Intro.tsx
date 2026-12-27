interface Props {
  text: string;
}

export default function Intro({ text }: Props) {
  return (
    <section className="bg-paper px-gutter py-18 wide:pt-30 wide:pb-32.5">
      <p className="max-w-295 text-intro leading-[1.24] font-semibold tracking-[-0.02em] text-pretty">
        {text}
      </p>
    </section>
  );
}
