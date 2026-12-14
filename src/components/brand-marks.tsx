/**
 * Real brand marks, drawn as inline SVG so they inherit `currentColor` and
 * follow the light/dark toggle without a second copy of each file.
 *
 * These are the genuine logos rather than the approximations that used to stand
 * in for them. Three things were done to the source art, which arrived as
 * 800x800 artboards:
 *
 * 1. **The artboard went.** Each file shipped a background `<rect>` (white for
 *    Apple/Codex/GitHub/Linear, brand colour for Claude and Granola) and, in the
 *    Codex and Granola files, a luminance `<mask>` whose rect was exactly the
 *    mark's own bounds, so it clipped nothing. All of it is dropped. The white
 *    rects especially had to go: kept, they would have rendered as bright tiles
 *    in dark mode.
 * 2. **The viewBox is square and centred on the mark's true bounds**, measured
 *    with `getBBox()` in a browser, since bezier extrema are not readable off
 *    the control points. The marks are not uniformly sized or centred in their
 *    source artboards (Apple is 469x578, GitHub 597x578), so framing each one
 *    on its own bounds is what makes a single `size` prop render them at
 *    matching optical weight. `optical` below is the only manual correction.
 * 3. **Coordinates are rounded to integers.** The art lives in an 800-unit space
 *    and renders around 18px, so one unit is roughly 0.02px and the two decimals
 *    the exports carried were three orders of magnitude below anything visible.
 *    That alone took the six paths from 12.8KB to 6.5KB.
 *
 * Colour is deliberately not part of the mark. Claude's orange and Granola's
 * olive live in their source files, but this site sets icon colour from the
 * theme vars, and five brand tiles in a row would read as a sponsor strip in the
 * middle of an editorial page. Silhouette carries the recognition here.
 *
 * Regenerating: the conversion is mechanical, not hand-tuned. Bounds come from
 * getBBox(), then the square viewBox is `max(w,h)` centred on those bounds.
 */

export type BrandMarkName = "apple" | "granola" | "linear" | "claude" | "codex" | "github" | "mobbin";

type Mark = {
  label: string;
  viewBox: string;
  d: string;
  /**
   * Optical size correction, applied by inflating the viewBox around its centre,
   * so a larger number draws the mark smaller. Geometric normalisation gets the
   * bounding boxes equal, which is not the same as looking equal: Apple is a
   * solid tall silhouette and reads heavier than the open, mostly-outline GitHub
   * cat at the same box height.
   */
  optical?: number;
};

const MARKS: Record<BrandMarkName, Mark> = {
  apple: {
    label: "Apple",
    viewBox: "111.44 111 578 578",
    optical: 1.1,
    d: "M595 617C571 653 546 688 507 688C468 689 456 665 412 665C368 665 354 688 317 689C279 690 251 651 227 616C177 544 139 413 190 325C215 281 260 253 309 252C346 251 381 277 404 277C427 277 470 246 514 251C533 252 586 258 620 308C617 310 557 345 557 418C558 505 634 535 635 535C634 537 623 577 595 617ZM430 154C451 130 486 112 515 111C519 145 505 179 485 203C465 228 432 247 400 244C395 211 412 176 430 154Z",
  },
  granola: {
    label: "Granola",
    viewBox: "114.06 114.05 571.89 571.89",
    d: "M397 686C456 686 518 673 543 655C559 643 567 644 582 631C586 627 587 626 588 624C643 580 674 522 674 448C674 326 588 244 465 244C356 244 274 312 274 401C274 481 336 539 426 539C431 539 433 536 439 536C461 536 478 530 490 518C495 511 506 499 507 498C513 494 514 487 515 484C516 481 518 480 519 476C521 471 519 465 519 460C519 451 523 442 523 433C523 409 494 385 469 385C466 385 466 383 464 383C462 383 461 385 459 385C457 385 455 382 453 382C450 382 449 384 446 384C438 384 438 385 432 385C430 385 428 386 426 387C424 388 424 389 422 389C419 389 417 390 417 391C417 397 418 396 415 396C412 396 410 397 409 397C407 398 409 401 406 403C404 404 404 405 403 409C403 412 399 413 399 417C399 419 400 420 400 421C400 424 393 423 393 427C393 429 395 430 395 433C395 435 393 436 393 437C393 439 395 440 395 441C395 444 391 445 391 447C391 449 393 451 393 453C393 454 391 454 391 456C391 458 391 455 394 460C396 464 396 465 394 468C392 471 387 473 382 473C358 473 355 448 342 444C338 443 337 442 337 441C337 439 337 440 339 437C342 435 342 433 342 432C342 430 342 429 341 428C336 421 334 412 334 401C334 349 398 305 459 305C477 305 474 310 485 310C488 310 486 310 490 309C501 307 520 311 534 319C575 339 602 388 602 444C602 541 517 611 403 611C340 611 298 591 256 544C251 539 258 545 250 532C241 516 242 526 242 526C240 523 234 513 232 510C228 506 224 506 222 504C220 501 223 496 222 493C221 489 211 482 210 478C209 475 205 453 205 449C205 445 208 444 208 441C208 437 203 436 200 431C197 425 196 412 196 397C196 390 196 387 198 370C198 364 207 364 207 358C207 356 206 353 206 351C206 349 206 348 206 347C230 246 338 172 457 172C498 172 529 179 578 200C594 206 617 194 617 182C618 178 616 177 615 175C615 172 612 169 610 169C609 168 608 167 607 165C605 162 604 161 599 160C597 159 596 159 595 157C593 155 592 154 589 153C587 152 586 153 584 152C583 152 583 151 581 150C581 149 580 149 578 149C521 119 483 114 433 114C324 114 228 161 168 242C163 249 165 261 158 267C144 281 126 352 126 398C126 436 135 487 147 515C171 570 160 547 164 552C171 563 176 564 179 567C179 567 181 571 181 574C181 576 181 577 181 578C183 582 191 587 193 590C198 595 202 606 211 614C224 627 243 637 303 665C324 675 312 670 314 671C319 672 326 672 330 675C332 677 330 676 336 676C337 676 337 677 338 677C339 678 340 680 342 680C343 680 344 679 346 679C347 680 351 682 355 684C358 686 358 686 359 685C363 682 365 685 368 685C369 685 371 685 375 685C379 685 379 686 397 686",
  },
  linear: {
    label: "Linear",
    viewBox: "111 111 578 578",
    d: "M118 467C117 461 123 458 127 462L338 673C342 677 339 683 333 682C227 657 143 573 118 467ZM111 382C111 384 112 385 113 386L414 687C415 688 416 689 418 689C432 688 445 686 458 684C463 683 464 677 461 674L126 339C123 336 117 337 116 342C114 355 112 368 111 382ZM135 283C134 285 135 287 137 289L511 663C513 665 515 666 517 665C528 660 538 655 547 649C550 647 551 643 548 640L160 252C157 249 153 250 151 253C145 262 140 272 135 283ZM184 215C182 213 182 210 184 208C237 148 314 111 400 111C559 111 689 241 689 400C689 486 652 563 592 616C590 618 587 618 585 616L184 215Z",
  },
  claude: {
    label: "Claude",
    viewBox: "112.72 112 575.02 575.02",
    d: "M226 494L339 431L341 425L339 423H333L314 421L250 420L194 417L139 414L125 411L113 394L114 385L126 378L142 379L179 382L233 385L273 387L332 394H341L342 390L339 388L337 386L280 348L219 308L187 284L169 272L161 261L157 237L173 220L194 221L199 222L221 239L267 274L326 319L334 326L338 324L338 322L334 316L303 256L268 196L253 171L249 156C247 151 246 145 246 139L264 115L274 112L298 115L307 124L322 158L346 211L383 284L395 306L401 325L402 331H406V328L409 287L415 237L421 172L422 154L432 132L449 121L464 127L475 144L474 154L467 198L452 268L444 315H449L455 309L478 278L518 228L535 208L556 187L569 176H594L612 203L603 232L578 264L557 291L526 332L508 364L510 367H514L583 352L620 345L663 338L683 347L686 356L678 376L631 387L575 399L493 418L492 418L493 420L530 424L546 425H585L658 431L677 442L687 458L686 469L656 484L617 475L525 453L494 446H490V448L516 474L564 517L625 573L628 586L620 598L612 597L559 556L539 539L493 500H490V504L500 520L556 604L559 630L555 638L540 644L525 640L491 594L457 543L430 496L427 498L410 671L403 680L386 687L371 676L363 658L371 623L380 577L388 540L395 494L399 479V478H395L360 526L309 597L267 640L257 644L240 636L242 620L251 607L309 533L343 487L366 461L365 458H364L212 557L185 561L173 549L175 532L180 526L226 494H226Z",
  },
  codex: {
    label: "Codex",
    viewBox: "108.84 108.39 583.21 583.21",
    d: "M333 321V266C333 262 334 258 338 256L449 192C464 184 482 180 500 180C570 180 613 234 613 291C613 295 613 299 613 304L498 237C491 233 485 233 478 237L333 321ZM590 535V404C590 396 587 390 580 386L435 302L482 275C486 272 490 272 494 275L604 338C636 357 657 396 657 434C657 478 631 518 590 535V535ZM298 420L251 392C247 390 245 386 245 382V254C245 193 293 146 357 146C381 146 404 154 423 168L309 234C302 238 298 244 298 252V420L298 420ZM400 479L333 440V360L400 321L468 360V440L400 479ZM444 654C420 654 397 646 378 632L492 566C499 562 502 556 502 548V380L550 408C554 410 556 414 556 418V546C556 607 508 654 444 654V654ZM307 525L197 462C165 443 144 404 144 366C144 321 170 282 211 265V397C211 405 215 410 222 414L366 498L319 525C315 528 311 528 307 525ZM301 620C235 620 187 571 187 510C187 506 188 501 189 497L302 562C309 566 316 566 323 562L468 479V534C468 538 467 542 463 544L352 608C337 616 319 620 301 620H301ZM444 689C514 689 572 639 586 573C650 557 692 496 692 434C692 394 675 354 643 326C646 314 648 302 648 290C648 207 581 145 504 145C488 145 473 147 458 153C432 127 396 111 357 111C287 111 228 161 215 227C150 243 109 304 109 366C109 406 126 446 157 474C155 486 153 498 153 510C153 593 220 655 297 655C313 655 328 653 343 647C369 673 405 689 444 689Z",
  },
  github: {
    label: "GitHub",
    viewBox: "102 101.64 596.72 596.72",
    d: "M354 533C277 524 223 469 223 397C223 368 234 337 251 316C244 296 245 256 254 239C277 236 308 248 327 265C349 258 372 254 401 254C429 254 453 258 474 264C492 248 524 236 547 239C555 254 557 295 549 315C568 337 578 367 578 397C578 469 523 523 445 533C465 546 478 574 478 606V666C478 684 493 694 510 687C616 647 699 541 699 411C699 246 565 111 400 111C235 111 102 246 102 411C102 540 184 647 295 687C311 693 326 683 326 667V620C318 624 307 626 298 626C259 626 237 605 220 566C214 550 207 541 193 539C186 539 184 536 184 532C184 525 196 520 207 520C224 520 239 531 254 552C266 569 278 577 293 577C307 577 316 571 330 558C340 548 347 539 354 533Z",
  },
  /* Mobbin came later (21 November 2026), as a 512px PNG of a black mark,
     wrapped in an SVG that inverted it by the OS's light or dark setting
     rather than the site's, so it vanished whenever the two disagreed. The
     mark is all straight edges, so it was traced from that PNG: each edge
     found to a fraction of a pixel from the antialiasing, then rounded. Its
     bounds are 512 by 236, so the square viewBox is the PNG's own frame. */
  mobbin: {
    label: "Mobbin",
    viewBox: "0 0 512 512",
    d: "M104 138H248V196L304 138H430V236H512V374H365V316L311 374H177V312L120 374H0V248Z",
  },
};

/** Inflate a viewBox around its own centre. >1 draws the mark smaller. */
function applyOptical(viewBox: string, optical: number | undefined) {
  if (!optical || optical === 1) return viewBox;
  const [x, y, w, h] = viewBox.split(" ").map(Number);
  const nw = w * optical;
  const nh = h * optical;
  const r = (n: number) => +n.toFixed(2);
  return `${r(x - (nw - w) / 2)} ${r(y - (nh - h) / 2)} ${r(nw)} ${r(nh)}`;
}

/**
 * Renders a mark at `size` square. Decorative by default, because these sit
 * beside a text label that already names the product and a screen reader
 * announcing "Linear" twice in a row is worse than not announcing the mark at
 * all. Pass `label` only where the mark stands alone.
 */
export function BrandMark({
  name,
  size = 18,
  className,
  label,
}: {
  name: BrandMarkName;
  size?: number;
  className?: string;
  label?: string;
}) {
  const mark = MARKS[name];
  const labelled = label !== undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox={applyOptical(mark.viewBox, mark.optical)}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...(labelled
        ? { role: "img" as const, "aria-label": label || mark.label }
        : { "aria-hidden": true, focusable: false })}
    >
      <path d={mark.d} />
    </svg>
  );
}

export const brandMarkLabel = (name: BrandMarkName) => MARKS[name].label;

/** True when `name` is a mark this file draws: for text that names a mark by
 *  a token, as the home page's showcase line does. */
export const isBrandMarkName = (name: string): name is BrandMarkName => Object.hasOwn(MARKS, name);
