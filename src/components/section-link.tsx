/**
 * Links to a section of the home page, from any page.
 *
 * This is a plain anchor on purpose. next/link ignores a click when the URL
 * already has the same hash, so a second click on "About" would do nothing.
 */
export function SectionLink({
  sectionId,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { sectionId: string }) {
  return <a href={`/#${sectionId}`} {...props} />;
}
