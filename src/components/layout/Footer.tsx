import Logo from "@/components/ui/Logo";

interface Props {
  name: string;
}

export default function Footer({ name }: Props) {
  return (
    <footer className="flex items-center gap-4.5 bg-ink px-5 py-9 text-paper wide:px-16">
      <Logo className="w-7" />
      <p>
        &copy; {new Date().getFullYear()} {name}
      </p>
    </footer>
  );
}
