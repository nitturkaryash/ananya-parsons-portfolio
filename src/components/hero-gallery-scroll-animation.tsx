import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"
import {
  MotionValue,
  motion,
  useScroll,
  useTransform,
} from "framer-motion"
import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

const bentoGridVariants = cva(
   /* Base styles for grid container:
   * - relative: enables absolute positioning for children
   * - grid: creates CSS Grid layout
   * - gap-4: adds 16px spacing between items
   * Animation origins:
   * - Randomized transform origins with varied vertical positions
   */
  "relative grid gap-2 [&>*:first-child]:origin-[-350%_-50%] [&>*:nth-child(2)]:origin-[450%_0%] [&>*:nth-child(3)]:origin-[-500%_0%] [&>*:nth-child(4)]:origin-[-150%_1050%] [&>*:nth-child(5)]:origin-[550%_0%] [&>*:nth-child(6)]:origin-[-540%_-500%]",
  {
    variants: {
      variant: {
                default: `
            // Adjust grid to ensure proper row heights
            grid-cols-16 grid-rows-[auto_auto_auto]
        
            // First child element (double the columns)
            [&>*:first-child]:col-span-16         // On mobile, spans all 16 columns (was 8)
            md:[&>*:first-child]:col-span-8       // On medium screens, spans 8 columns (was 4)
            [&>*:first-child]:row-span-2          // Keep same row span
        
            // Second child element (double columns)
            [&>*:nth-child(2)]:col-span-8         // Spans 8 columns (was 4)
            md:[&>*:nth-child(2)]:row-span-2      // Keep same row span
            [&>*:nth-child(2)]:hidden             // Keep same visibility
            md:[&>*:nth-child(2)]:block           // Keep same visibility
        
            // Third child element (double columns)
            [&>*:nth-child(3)]:col-span-5         // Spans 6 columns (was 3)
            md:[&>*:nth-child(3)]:row-span-2      // Keep same row span
            [&>*:nth-child(3)]:hidden             // Keep same visibility
            md:[&>*:nth-child(3)]:block           // Keep same visibility
        
            // Fourth child element (double columns)
            [&>*:nth-child(4)]:col-span-4         // Spans 4 columns (was 2)
            md:[&>*:nth-child(4)]:row-span-1      // Keep same row span
        
            // Fifth child element (double columns)
            [&>*:nth-child(5)]:col-span-7         // Spans 6 columns (was 3)
            md:[&>*:nth-child(5)]:row-span-2      // Keep same row span
        
            // Sixth child element (double columns)
            [&>*:nth-child(6)]:col-span-4         // Spans 4 columns (was 2)
            md:[&>*:nth-child(6)]:row-span-1      // Keep same row span
        `,
        threeCells: `
          grid-cols-2 grid-rows-2
          [&>*:first-child]:col-span-2
      `,
        fourCells: `
        grid-cols-3 grid-rows-2
        [&>*:first-child]:col-span-1
        [&>*:nth-child(2)]:col-span-2
        [&>*:nth-child(3)]:col-span-2
      `,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface ContainerScrollContextValue {
  scrollYProgress: MotionValue<number>
}
const ContainerScrollContext = React.createContext<
  ContainerScrollContextValue | undefined
>(undefined)
function useContainerScrollContext() {
  const context = React.useContext(ContainerScrollContext)
  if (!context) {
    throw new Error(
      "useContainerScrollContext must be used within a ContainerScroll Component"
    )
  }
  return context
}
const ContainerScroll = ({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: scrollRef,
  })
  return (
    <ContainerScrollContext.Provider value={{ scrollYProgress }}>
      <div
        ref={scrollRef}
        className={cn("relative min-h-screen w-full", className)}
        {...props}
      >
        {children}
      </div>
    </ContainerScrollContext.Provider>
  )
}

const BentoGrid = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof bentoGridVariants>
>(({ variant, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(bentoGridVariants({ variant }), className)}
      {...props}
    />
  )
})
BentoGrid.displayName = "BentoGrid"

const BentoCell = React.forwardRef<HTMLDivElement, ComponentProps<typeof motion.div>>(
  ({ className, style, ...props }, ref) => {
    const { scrollYProgress } = useContainerScrollContext()
    const translate = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "0%"])
    const scale = useTransform(scrollYProgress, [0, 0.9], [0.8, 1])
    // Add this line for fade effect
    const opacity = useTransform(scrollYProgress, [0.1, 0.3], [0.5, 1])


    return (
      <motion.div
        ref={ref}
        className={cn("h-full", className)}
        style={{ translate, scale, opacity, height: '100%', ...style }}
        {...props}
      ></motion.div>
    )
  }
)
BentoCell.displayName = "BentoCell"

const ContainerScale = React.forwardRef<HTMLDivElement, ComponentProps<typeof motion.div>>(
  ({ className, style, ...props }, ref) => {
    const { scrollYProgress } = useContainerScrollContext()
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0])

    const position = useTransform(scrollYProgress, (pos) =>
      pos >= 0.6 ? "absolute" : "fixed"
    )
    return (
      <motion.div
        ref={ref}
        className={cn("left-1/2 top-1/2  size-fit", className)}
        style={{
          translate: "-50% -50%",
          scale,
          position,
          opacity,
          ...style,
        }}
        {...props}
      />
    )
  }
)
ContainerScale.displayName = "ContainerScale"
export { ContainerScroll, BentoGrid, BentoCell, ContainerScale }
