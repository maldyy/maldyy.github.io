# v0.2.0 acceptance tests
Run after GitHub Pages finishes deploying. Record PASS or FAIL for each.

1. Homepage displays the compact photo banner, readable name and tagline, original charcoal/steel-blue design and six cards; projects are immediately below the banner with no large introduction.
2. Each card has a distinct thumbnail; all images load.
3. Selecting Mechanical design shows only CNC Component Redesign.
4. Selecting All disciplines and Professional shows four projects.
5. Selecting Personal shows two projects.
6. Combining Personal and Mechanical design shows zero and an empty-state message.
7. Resetting both filters shows six projects and correct count.
8. All six project pages open at their original URLs and show the structured sections.
9. Metadata shows tools, skills, context and contribution; unknown years are clearly marked.
10. Clicking a gallery image opens its enlarged view; Escape, close button and backdrop dismiss it.
11. Keyboard navigation works; focus returns to gallery link after closing.
12. Previous/next project links follow order; first and last have only the applicable link.
13. Both All projects links return to the homepage project section.
14. About, Resume, Contact and PM. home links still work; footer shows v0.2.0.
15. Mobile layout has no horizontal overflow; banner text remains readable and filters and gallery remain usable.
16. With JavaScript disabled, all cards remain visible and gallery images open as direct links.
17. Optional: copy the template to a temporary project, set a unique order and confirm it appears in the collection and filters; remove the test project afterward.
