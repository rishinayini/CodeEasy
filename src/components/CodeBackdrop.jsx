// Faded Java snippet behind the login page, as in the Figma design.
const LINES = [
  [['k', 'import'], ['d', ' java.util.'], ['t', 'ArrayList'], ['d', ';']],
  [['k', 'import'], ['d', ' java.util.'], ['t', 'List'], ['d', ';']],
  [],
  [['c', '/**']],
  [['c', ' * A little practice. A world of possibilities.']],
  [['c', ' * Welcome to CodeEasy.']],
  [['c', ' */']],
  [['k', 'public class '], ['t', 'CodeEasy'], ['d', ' {']],
  [['k', '  private final '], ['t', 'String'], ['d', ' name;']],
  [['k', '  private final '], ['t', 'List'], ['d', '<'], ['t', 'String'], ['d', '> lessons;']],
  [['k', '  private int'], ['d', ' progress;']],
  [],
  [['k', '  public '], ['t', 'CodeEasy'], ['d', '('], ['t', 'String'], ['d', ' name) {']],
  [['k', '    this'], ['d', '.name = name;']],
  [['k', '    this'], ['d', '.lessons = '], ['k', 'new '], ['t', 'ArrayList'], ['d', '<>();']],
  [['k', '    this'], ['d', '.progress = '], ['s', '0'], ['d', ';']],
  [['d', '  }']],
  [],
  [['k', '  public '], ['t', 'String'], ['d', ' welcome() {']],
  [['k', '    return '], ['s', '"Hello, "'], ['d', ' + name + '], ['s', '". Ready to create something new?"'], ['d', ';']],
  [['d', '  }']],
  [],
  [['k', '  public void'], ['d', ' learn() {']],
  [['k', '    for'], ['d', ' ('], ['t', 'String'], ['d', ' lesson : lessons) {']],
  [['t', '      System'], ['d', '.out.println('], ['s', '"Learning: "'], ['d', ' + lesson);']],
  [['d', '      progress++;']],
  [['d', '    }']],
  [['d', '  }']],
  [],
  [['k', '  public static void'], ['d', ' main('], ['t', 'String'], ['d', '[] args) {']],
  [['t', '    CodeEasy'], ['d', ' student = '], ['k', 'new '], ['t', 'CodeEasy'], ['d', '('], ['s', '"World"'], ['d', ');']],
  [['d', '    student.addLesson('], ['s', '"One line at a time"'], ['d', ');']],
  [['t', '    System'], ['d', '.out.println(student.welcome());']],
  [['d', '  }']],
  [['d', '}']],
];

const COLORS = { k: 'text-purple', t: 'text-blue', s: 'text-green', c: 'text-placeholder', d: 'text-secondary' };

export default function CodeBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <pre className="m-0 px-8 pt-5 font-mono text-xs leading-4 opacity-40">
        {LINES.map((tokens, i) => (
          <div key={i}>
            {tokens.length === 0
              ? ' '
              : tokens.map(([type, text], j) => (
                  <span key={j} className={COLORS[type]}>
                    {text}
                  </span>
                ))}
          </div>
        ))}
      </pre>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-page/80 to-page" />
    </div>
  );
}
