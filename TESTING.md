# v0.2.0 acceptance tests
Run after GitHub Pages finishes deploying. Record PASS or FAIL for each.

1. Homepage displays the compact photo banner, readable name and tagline, original charcoal/steel-blue design and six cards; projects are immediately below the banner with no large introduction.
2. Each card has a distinct thumbnail; all images load.
3. All six projects appear in their configured order without filters, a project counter or the PORTFOLIO / 01 label.
4. The photo continues behind the project grid at the same width as the banner, with the left-to-right fade and bordered intro retained; text remains readable.
5. All six project pages open at their original URLs and show the structured sections.
6. Metadata shows tools, skills, context and contribution; unknown years are clearly marked.
7. Clicking a gallery image opens its enlarged view; Escape, close button and backdrop dismiss it.
8. Keyboard navigation works; focus returns to gallery link after closing.
9. Previous/next project links follow order; first and last have only the applicable link.
10. Both All projects links return to the homepage project section.
11. About, Resume, Contact and PM. home links still work; footer shows v0.2.0.
12. Mobile layout has no horizontal overflow; banner text remains readable, background crops cleanly and gallery remains usable.
13. With JavaScript disabled, all cards remain visible and gallery images open as direct links.
14. Optional: copy the template to a temporary project, set a unique order and confirm it appears in the collection in the correct order; remove the test project afterward.
