import React from 'react'
import type { Metadata } from 'next'
import { assetPath } from '@/lib/assetPath'

export const metadata: Metadata = {
  alternates: { canonical: '/how-to-make-your-own' },
  title: 'How to Make Your Own',
  description:
    'Step-by-Step Guide to Creating DIY Irrigation Pipes: materials, drill-bit sizes and all 14 steps.',
}

// Text, links and layout carried over verbatim from the original WordPress page.
const LOWES = {
  pipe: 'https://www.lowes.com/pd/ADS-3-in-x-10-ft-Corrugated-Drain-Pipe/5004322807',
  bit18:
    'https://www.lowes.com/pd/DEWALT-1-8-in-x-6-in-Black-Oxide-Coated-Hss-Twist-Drill-Bit/3419826',
  bit116:
    'https://www.lowes.com/pd/DEWALT-2-Piece-1-16-in-x-Set-Black-Oxide-Coated-HSS-Twist-Drill-Bit/3422480',
  bit38:
    'https://www.lowes.com/pd/DEWALT-3-8-in-x-6-in-Black-Oxide-Coated-Hss-Twist-Drill-Bit/3419734',
  adhesive:
    'https://www.lowes.com/pd/LOCTITE-PL-Premium-3x-Brown-Polyurethane-Interior-Exterior-Construction-Adhesive-Actual-Net-Contents-10-fl-oz/1000194201',
  weed: 'https://www.lowes.com/pd/Sta-Green-Basic-Landscape-Fabric-Common-3x-50-Actual-3-x-50/1002544118',
}
const SLIDES =
  'https://docs.google.com/presentation/d/1TY7w8RVn4I185YxoWpWsCPsX4uqA-0a-eTIpar5TZ1o/edit?usp=sharing'

const Ext: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-[color:var(--sw-primary)] hover:underline"
  >
    {children}
  </a>
)

const HowToPage = () => {
  return (
    <article className="pt-28 md:pt-32 pb-20 bg-white text-[15px] leading-[1.75]">
      <div className="sw-container">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10">
          <h1 className="sw-heading-plex font-medium text-4xl md:text-5xl text-black leading-tight max-w-3xl">
            Step-by-Step Guide to Creating DIY Irrigation Pipes
          </h1>
          <a
            href={SLIDES}
            target="_blank"
            rel="noopener noreferrer"
            className="sw-heading-plex shrink-0 bg-[#1f4e6e] hover:bg-[color:var(--sw-navy)] text-white font-semibold text-sm px-8 py-4 rounded-full transition-colors"
          >
            View Google Slides
            <br />
            (general tutorial)
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <div className="space-y-4">
            <p>
              Step 1. Based on the length of the roots of the tree in feet, or the preferred length
              of the pipe you want, purchase the specific size from a hardware store called
              Lowe&rsquo;s. <Ext href={LOWES.pipe}>Click this hyperlink to view the product</Ext>.
              Since it is 10 feet, use a pipe cutter to the desired length. You can create up four
              or five of these for each of your trees if you prefer it to be around 1.5 feet long.
            </p>
            <p>
              Step 2. Once bought, use a drill that can create different sizes of holes in the pipe.
              Make sure to use a marker before drilling the holes to mark the spot. Next few steps
              describe where to place the holes.
            </p>
            <p>
              Step 3. Grab a marker and mark 1 hole on the lowest point of the pipe. Make another
              one directly on the other half of the pipe, so that the two holes are aligned and
              proportionate. This is created for drainage for the remaining water after irrigation.
            </p>
            <p>
              Step 4. Using a ruler, measure 1.5 inches up, and mark 1 hole there. Around that same
              height, measure 3 other holes around it, as equally spaced as possible. Keep repeating
              this until you reach the holes made in step 5.
            </p>
            <p>
              Step 5. Draw a huge hole 3 inches down from the top of the pipe, and one on the
              opposite side directly across of it, just like the 2 small holes near the bottom.
            </p>
            <p>
              Step 6. Lastly, draw a circle to a even bigger size and you can put it anywhere near
              the top, wherever you prefer. This hole will be used for the water pipe, because you
              will enter the water pipe through this hole, to fill the whole drainage pipe with
              water.
            </p>
            <p>
              Step 7. Now drill the holes made in Step 3 with the smallest drill size bit, and use
              this same size for Step 4.
            </p>
            <p>
              Step 8. Change the drill bit to a bigger size, and drill the two holes that were
              create in Step 5.
            </p>
            <p>
              Step 9. Lastly, change the drill bit to a even bigger size and drill this one hole
              anywhere near the top, where you first marked it in Step 6.
            </p>
          </div>
          <img
            src={assetPath('/Images/savewatersaveplanet/how-to-1.jpeg')}
            alt="Drilled drainage pipe standing upright in the grass"
            width={993}
            height={1178}
            className="w-full h-auto"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <img
            src={assetPath('/Images/savewatersaveplanet/how-to-2.jpeg')}
            alt="Pipe with a drilled top hole placed in a dug hole next to a shovel"
            width={816}
            height={1138}
            className="w-full h-auto order-2 md:order-1"
          />
          <div className="space-y-4 order-1 md:order-2">
            <p>
              Step 10. Now that your pipe has all the necessary holes, use Construction Adhesive
              Glue to glue a lid to the bottom of the pipe. We used a lid from a Pringles can, but
              you can try finding another reusable can that fits the pipe. Glue it carefully with
              gloves and wait around 24 hours to make sure that the it&rsquo;s solidified.
            </p>
            <p>
              Step 11. Grab Weed Protector Cloth, and use scissors to cut enough from it that it
              wraps all around the pipe and then some more. This helps prevent rocks and other small
              pebbles from lodging into the holes and blocking it. Use a small rope or thread to tie
              the cloth around the pipe and cut just enough cloth from the top so that you can still
              access the top hole.
            </p>
            <p>
              Step 12. Use the Pringles Can and cut slices from the top, so that it&rsquo;s equally
              cut into eighths. Then try to bend and fold it all together so that it can fit on the
              top of the pipe. This will serve as a lid so that you can check the inside of the pipe
              and also mix fertilizer if you want.
            </p>
            <p>
              Step 13. Use a shovel, and start to dig a long hole next to the tree you want to use
              the irrigation system for. Once it is deep enough, place the pipe in the middle, fill
              the hole back up again, and fit the Pringles can on the top of the pipe.
            </p>
            <p>
              Step 14. Make sure the top hole is visible from above ground and place your water pipe
              inside the top hole so that pipe can irrigate water. Now you&rsquo;re done, but make
              sure to watch our youtube video to understand the procedure thoroughly.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-16">
          <div>
            <h2 className="font-[family-name:var(--font-open-sans)] text-2xl leading-snug mb-6">
              Why are the sizes of the holes smaller near the bottom of the pipe?
            </h2>
            <p>
              This is specifically designed to water the lower roots of the trees for a longer
              period of time compared to the higher parts of it. This might be a slightly difficult
              concept, but since the holes are smaller, the amount of water than can flow through it
              will be at a slower rate than the bigger holes which already quickly had water pass
              through them. In other words, the deep roots will be watered more thoroughly, since
              that&rsquo;s the most important part of the tree to water. Additionally, this water
              cannot be evaporated or lost in the soil either because of how deep it irrigates the
              plant.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-open-sans)] text-2xl leading-snug mb-6">
              Which drill bit sizes should I use since there are many different definitions of small
              and big sizes?
            </h2>
            <p>
              The pictures show a general idea of the holes, but the ones that we used are from Home
              Depot. Remember, that the sizes are just a general assumption, the exact sizes can be
              different, it does not have to be specific. For Step 3, the smallest drill bit size
              used is 1/16 drill bit. For Step 5, the slightly bigger hole is 1/8, and these first
              two sizes can be found at this link if you do not own these drill bit sizes or any
              sizes close to them. The biggest size at the end of Step 5 that we used is 3/8.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-open-sans)] text-2xl leading-snug mb-6">
              What if I make a mistake and accidently start with a bigger size instead?
            </h2>
            <p>
              Since these directions are extremely specific, there is little room for mistake.
              However, depending on the slip-up, you can flip the pipe upside down and drill small
              holes on the bottom of it and continue with the directions. If the mistake was only
              one hole, you can continue with the process because one wrong sized hole won&rsquo;t
              mess up the whole irrigation pipe.
            </p>
          </div>
        </div>

        <div className="max-w-xl">
          <h2 className="font-[family-name:var(--font-open-sans)] font-bold underline text-base text-black text-center mb-4">
            Materials Used
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <Ext href={LOWES.pipe}>Pipe</Ext>
            </li>
            <li>Pipecutter</li>
            <li>
              3 drill bit sizes: <Ext href={LOWES.bit18}>1/8</Ext>,{' '}
              <Ext href={LOWES.bit116}>1/16</Ext>, <Ext href={LOWES.bit38}>3/8</Ext> &nbsp;*sizes
              may vary depending on preferences
            </li>
            <li>Drill</li>
            <li>A marker</li>
            <li>A Pringles can (with the lid)</li>
            <li>Gloves</li>
            <li>
              <Ext href={LOWES.adhesive}>Construction Adhesive</Ext>
            </li>
            <li>
              <Ext href={LOWES.weed}>Weed Protector</Ext>
            </li>
            <li>Scissors</li>
            <li>Thread/rope/yarn</li>
            <li>Shovel</li>
          </ul>
        </div>
      </div>
    </article>
  )
}

export default HowToPage
