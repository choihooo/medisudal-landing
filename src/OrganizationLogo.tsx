export function OrganizationLogo({ number }: { number: string }) {
  const index = Number(number) - 1;
  return (
    <span
      className="organization-logo"
      aria-hidden="true"
      style={{
        backgroundPosition: `${(index % 5) * 25}% ${Math.floor(index / 5) * (100 / 3)}%`,
      }}
    />
  );
}
