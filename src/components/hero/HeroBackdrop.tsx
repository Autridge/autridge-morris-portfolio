import React, { useEffect, useRef } from "react";
import { animate, createScope, svg } from "animejs";
import { MOTION, motionAllowed } from "./motion.config";
import styles from "./HeroBackdrop.module.css";

export const HeroBackdrop: React.FC = () => {
  const root = useRef<HTMLDivElement | null>(null);
  const scope = useRef<ReturnType<typeof createScope> | null>(null);
  const ambient = useRef<Array<ReturnType<typeof animate>>>([]);
  const nodeRects = useRef<DOMRect[]>([]);
  const activeNode = useRef<number | null>(null);
  const inView = useRef(true);

  useEffect(() => {
    const element = root.current;
    const svgMap = element?.querySelector("svg");
    if (!element || !svgMap) return;

    const routes = Array.from(
      svgMap.querySelectorAll<SVGPathElement>("[data-route]"),
    );
    const nodeGroups = Array.from(
      svgMap.querySelectorAll<SVGGElement>("[data-route-node]"),
    );
    const refreshNodeRects = () => {
      nodeRects.current = nodeGroups.map(
        (group) =>
          group.querySelector("circle")?.getBoundingClientRect() ??
          new DOMRect(),
      );
    };
    refreshNodeRects();

    scope.current = createScope({ root: element }).add(() => {
      if (motionAllowed()) {
        routes.forEach((path) =>
          ambient.current.push(
            animate(svg.createDrawable(path), {
              draw: "0 1",
              duration: MOTION.duration.svgDraw,
              ease: MOTION.ease.out,
            }),
          ),
        );
        Array.from(
          svgMap.querySelectorAll<SVGCircleElement>("[data-route-packet]"),
        ).forEach((packet, index) => {
          const path = routes[index % routes.length];
          if (path)
            ambient.current.push(
              animate(packet, {
                ...svg.createMotionPath(path),
                duration:
                  MOTION.duration.ambient +
                  index * MOTION.distance.packetInterval,
                ease: MOTION.ease.linear,
                loop: true,
                delay: index * MOTION.distance.packetDelay,
              }),
            );
        });
      }
    });

    const revealNode = (nextIndex: number | null) => {
      if (activeNode.current === nextIndex) return;
      const previous = activeNode.current;
      activeNode.current = nextIndex;
      [previous, nextIndex].forEach((index) => {
        if (index === null || index === undefined) return;
        const group = nodeGroups[index];
        if (!group) return;
        const label = group.querySelector("text");
        const point = group.querySelector("circle");
        const opacity = index === nextIndex ? 1 : 0;
        const pointOpacity = index === nextIndex ? 0.65 : 0.12;
        if (!motionAllowed()) {
          if (label) label.style.opacity = String(opacity);
          if (point) point.style.opacity = String(pointOpacity);
          return;
        }
        scope.current?.add(() => {
          if (label)
            animate(label, {
              opacity,
              duration: MOTION.duration.micro,
              ease: MOTION.ease.out,
            });
          if (point)
            animate(point, {
              opacity: pointOpacity,
              duration: MOTION.duration.micro,
              ease: MOTION.ease.out,
            });
        });
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      let closest: number | null = null;
      let closestDistance: number = MOTION.threshold.nodeRevealRadiusPx;
      nodeRects.current.forEach((bounds, index) => {
        const distance = Math.hypot(
          event.clientX - (bounds.left + bounds.width / 2),
          event.clientY - (bounds.top + bounds.height / 2),
        );
        if (distance < closestDistance) {
          closest = index;
          closestDistance = distance;
        }
      });
      revealNode(closest);
    };

    const updatePlayback = () => {
      ambient.current.forEach((animation) => {
        if (document.hidden || !inView.current || !motionAllowed())
          animation.pause();
        else animation.play();
      });
    };
    const visibilityChanged = () => updatePlayback();
    const motionChanged = () => updatePlayback();
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = Boolean(entry?.isIntersecting);
      updatePlayback();
    });
    const resizeObserver = new ResizeObserver(refreshNodeRects);
    resizeObserver.observe(svgMap);
    nodeGroups.forEach((group) => {
      const circle = group.querySelector("circle");
      if (circle) resizeObserver.observe(circle);
    });
    observer.observe(element);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", refreshNodeRects, { passive: true });
    window.addEventListener("scroll", refreshNodeRects, { passive: true });
    window.addEventListener("abm-motion-change", motionChanged);
    document.addEventListener("visibilitychange", visibilityChanged);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", refreshNodeRects);
      window.removeEventListener("scroll", refreshNodeRects);
      window.removeEventListener("abm-motion-change", motionChanged);
      document.removeEventListener("visibilitychange", visibilityChanged);
      scope.current?.revert();
      scope.current = null;
      ambient.current = [];
    };
  }, []);

  return (
    <div ref={root} className={styles.backdrop} aria-hidden="true">
      <div className={styles.colorBloom} />
      <div className={styles.textScrim} />
      <svg
        className={styles.routeMap}
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          className={styles.gridLine}
          d="M0 110 Q380 65 720 112 T1440 94 M0 790 Q380 835 720 786 T1440 810"
        />
        <path
          data-route
          className={styles.route}
          d="M4 95 C250 20 475 45 720 105 S1170 40 1436 92"
        />
        <path
          data-route
          className={styles.route}
          d="M4 795 C245 866 478 836 720 790 S1180 862 1436 808"
        />
        <circle data-route-packet className={styles.routePacket} r="2.5" />
        <circle data-route-packet className={styles.routePacket} r="2.5" />
        <circle data-route-packet className={styles.routePacket} r="2.5" />
        <circle data-route-packet className={styles.routePacket} r="2.5" />
        <g data-route-node className={`${styles.nodeGroup} ${styles.leftNode}`}>
          <circle cx="30" cy="280" r="3" />
          <text x="40" y="284">
            BRAND
          </text>
        </g>
        <g data-route-node className={`${styles.nodeGroup} ${styles.leftNode}`}>
          <circle cx="45" cy="640" r="3" />
          <text x="55" y="644">
            TYPE
          </text>
        </g>
        <g data-route-node className={styles.nodeGroup}>
          <circle cx="1410" cy="300" r="3" />
          <text x="1400" y="304" textAnchor="end">
            API
          </text>
        </g>
        <g data-route-node className={styles.nodeGroup}>
          <circle cx="1400" cy="620" r="3" />
          <text x="1390" y="624" textAnchor="end">
            DB
          </text>
        </g>
        <g data-route-node className={styles.nodeGroup}>
          <circle cx="1380" cy="700" r="3" />
          <text x="1370" y="704" textAnchor="end">
            QUEUE
          </text>
        </g>
      </svg>
      <div className={styles.bottomFade} />
    </div>
  );
};
