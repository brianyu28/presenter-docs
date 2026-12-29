import { usePrismTheme } from "@docusaurus/theme-common";
import {
  BrowserCanvasRenderer,
  Color,
  Presentation,
  type Slide as PresenterSlide,
} from "presenter";
import { Highlight } from "prism-react-renderer";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import styles from "./PresenterDemo.module.css";

interface PresenterDemoProps {
  /** A whole presentation to show, instead of slides on their own. */
  readonly presentation?: Presentation;
  /** The slide to show, or several to move between. */
  readonly slide?: PresenterSlide | readonly PresenterSlide[];
  readonly backgroundColor?: Color;
  readonly images?: Readonly<Record<string, string>>;
  readonly code?: string;
  readonly codeLanguage?: string;
  readonly showControls?: boolean;
  readonly slideWidthPercent?: number;
  readonly slideMaxWidth?: number;
  readonly codeHeight?: string;
}

const DEFAULT_BACKGROUND_COLOR = Color("#1c1c1c");
const NO_IMAGES: Readonly<Record<string, string>> = {};

/** Says whenever it draws, since keys, touch, and objects on slides can all change the build. */
class DemoRenderer extends BrowserCanvasRenderer {
  onRender: (() => void) | null = null;

  override renderSlide(slideIndex: number, buildIndex?: number, buildTime?: number | null): void {
    super.renderSlide(slideIndex, buildIndex, buildTime);
    this.onRender?.();
  }
}

export default function PresenterDemo({
  presentation: wholePresentation,
  slide,
  backgroundColor = DEFAULT_BACKGROUND_COLOR,
  images = NO_IMAGES,
  code,
  codeLanguage = "tsx",
  showControls = false,
  slideWidthPercent = 50,
  slideMaxWidth = 800,
  codeHeight,
}: PresenterDemoProps): ReactNode {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<BrowserCanvasRenderer | null>(null);
  const [canGoNext, setCanGoNext] = useState(false);
  const [canGoPrevious, setCanGoPrevious] = useState(false);
  const hasSlide = slide !== undefined;
  const hasCode = code !== undefined;

  const presentation = useMemo(() => {
    if (wholePresentation !== undefined) {
      return wholePresentation;
    }
    if (slide === undefined) {
      return null;
    }
    const slides = "objects" in slide ? [slide] : [...slide];
    return Presentation({
      title: slides[0]?.title || "Presenter.js",
      backgroundColor,
      slides,
      resources: { images: { ...images } },
    });
  }, [backgroundColor, images, slide, wholePresentation]);

  const updateControlState = useCallback(() => {
    const renderer = rendererRef.current;
    setCanGoNext(renderer?.hasNext() ?? false);
    setCanGoPrevious(renderer?.hasPrevious() ?? false);
  }, []);

  /** Runs a button's action, and then lets the keyboard control the demo, as clicking it does. */
  const control = (event: MouseEvent, action: (renderer: BrowserCanvasRenderer) => void) => {
    if (rendererRef.current !== null) {
      action(rendererRef.current);
    }
    // Buttons pressed from the keyboard keep focus, so that they can be pressed again
    if (event.detail > 0) {
      const container = hostRef.current?.firstElementChild;
      if (container instanceof HTMLElement) {
        container.focus({ preventScroll: true });
      }
    }
  };

  useEffect(() => {
    const host = hostRef.current;
    if (host === null || presentation === null) {
      rendererRef.current = null;
      setCanGoNext(false);
      setCanGoPrevious(false);
      return;
    }

    const renderer = new DemoRenderer({
      // Don't cache presentation state, since multiple presentations share same title
      cacheDurationMinutes: 0,
      // The demo has buttons of its own
      controls: false,
      element: host,
      presentation,
    });
    renderer.onRender = updateControlState;
    rendererRef.current = renderer;
    void renderer.present();

    return () => {
      renderer.onRender = null;
      if (rendererRef.current === renderer) {
        rendererRef.current = null;
      }
      // Also stops anything running in web views
      renderer.destroy();
      host.replaceChildren();
    };
  }, [presentation, updateControlState]);

  if (!hasSlide && !hasCode) {
    return null;
  }

  const slideStyle = {
    "--presenter-demo-slide-width": `${slideWidthPercent}%`,
    "--presenter-demo-slide-max-width": `${slideMaxWidth}px`,
  } as CSSProperties;

  return (
    <div className={styles.demo} style={slideStyle}>
      {hasSlide && (
        <div className={hasCode ? styles.slideColumn : styles.slideOnly}>
          <div className={styles.slideFrame} ref={hostRef} />
          {showControls && (
            <div className={styles.controls} aria-label="Presentation controls">
              <ControlButton
                label="Reset"
                disabled={!canGoPrevious}
                onClick={(event) => control(event, (renderer) => renderer.renderSlide(0))}
              >
                <ResetIcon />
              </ControlButton>
              <ControlButton
                label="Previous"
                disabled={!canGoPrevious}
                onClick={(event) => control(event, (renderer) => renderer.previous())}
              >
                <PreviousIcon />
              </ControlButton>
              <ControlButton
                label="Next"
                disabled={!canGoNext}
                onClick={(event) => control(event, (renderer) => renderer.next())}
              >
                <NextIcon />
              </ControlButton>
            </div>
          )}
        </div>
      )}
      {hasCode && (
        <CodeBlock
          code={code}
          height={codeHeight}
          language={codeLanguage}
          isPairedWithSlide={hasSlide}
        />
      )}
    </div>
  );
}

function CodeBlock({
  code,
  height,
  language,
  isPairedWithSlide,
}: {
  readonly code: string;
  readonly height?: string;
  readonly language: string;
  readonly isPairedWithSlide: boolean;
}): ReactNode {
  const prismTheme = usePrismTheme();

  return (
    <Highlight code={code.trim()} language={language} theme={prismTheme}>
      {({ className, getLineProps, getTokenProps, style, tokens }) => (
        <pre
          className={`${className} ${
            isPairedWithSlide ? styles.codeColumn : styles.codeOnly
          }`}
          style={{
            ...style,
            height,
          }}
        >
          <code>
            {tokens.map((line, lineIndex) => {
              const lineProps = getLineProps({ line });

              return (
                <span
                  key={lineIndex}
                  {...lineProps}
                  className={`${lineProps.className ?? ""} ${styles.codeLine}`}
                >
                  {line.map((token, tokenIndex) => (
                    <span key={tokenIndex} {...getTokenProps({ token })} />
                  ))}
                </span>
              );
            })}
          </code>
        </pre>
      )}
    </Highlight>
  );
}

function ControlButton({
  children,
  disabled,
  label,
  onClick,
}: {
  readonly children: ReactNode;
  readonly disabled: boolean;
  readonly label: string;
  readonly onClick: (event: MouseEvent) => void;
}): ReactNode {
  return (
    <button
      className={styles.controlButton}
      disabled={disabled}
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function ResetIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5v6h6" />
      <path d="M5.5 9.5A7 7 0 1 1 7 18.3" />
    </svg>
  );
}

function PreviousIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function NextIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
