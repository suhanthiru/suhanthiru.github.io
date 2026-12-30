const MATH = [
  {
    "slug": "npt-bound-entanglement",
    "title": "Can Four Copies Unlock Qutrit Entanglement?",
    "folder": "npt-bound-entanglement",
    "field": "Quantum information",
    "formula": "α = −1/2 · Draft",
    "question": "At α = −1/2, can four copies of a qutrit Werner state yield usable entanglement, or is every allowed distillation test nonnegative?",
    "history": "Exact certificates settle the qutrit threshold for one, two and three copies. Tomar’s published four-copy certificate reaches α = −0.4979. Faisal’s independent existence result concerns a different question from this specific endpoint.",
    "goal": "Check the four-copy proof and determine whether nonnegativity persists for any number of copies.",
    "impact": "Resolving this endpoint would pin down how much having several copies helps convert a noisy quantum resource into usable entanglement. A proof covering every copy count would explain why this particular state remains locked even with arbitrarily many copies.",
    "sources": {
      "Replay report": "endpoint/four-replay-report.md",
      "Proof draft": "endpoint/four-endpoint.md",
      "Previous bound": "endpoint/sharp-five.md",
      "Split arithmetic": "endpoint/split-arithmetic.md",
      "Two additional tests": "endpoint/two-extra-cuts.md",
      "Four-copy bound": "endpoint/five-replica-bound.md",
      "Certificate replay": "endpoint/replay-five.md",
      "Earlier manuscript": "draft.md",
      "Replay instructions": "README.md",
      "Verification notes": "verification.md",
      "Stability near pair products": "neighborhood.md"
    },
    "discovered": true,
    "mainPaper": "note.pdf",
    "pdf": "papers/npt-bound-entanglement.pdf",
    "updates": [
      {
        "at": "2026-12-28T22:09:09.933Z",
        "majorMilestone": true,
        "headline": "A larger interval for every number of qutrit copies",
        "text": "The revised certificate improves on the original parameter of Faisal by about 0.00000912. The draft reports undistillability through t = 0.34389778 for every copy count. Independent review is pending. The endpoint at 0.5 remains open for arbitrary copy counts.",
        "file": "endpoint/qutrit-gain.md"
      },
      {
        "at": "2026-12-28T21:39:23.241Z",
        "headline": "How far does the qutrit certificate reach?",
        "text": "Changing two blocks in the certificate of Faisal raises its parameter from about 0.3438886631 to 0.3438887037. The draft reports undistillability through t = 0.3438887 for every copy count. Independent review is pending. The endpoint at 0.5 remains open for arbitrary copy counts.",
        "file": "endpoint/qutrit-perturbation.md"
      },
      {
        "at": "2026-12-28T21:09:21.800Z",
        "headline": "Does the interval for qutrits have to shrink with more copies?",
        "text": "A new draft proposes an exact minimum on a fixed interval extending about 0.000000000444 above one third. It relies on the qutrit theorem of Faisal and leaves the undistillability threshold unchanged. The proof awaits independent review.",
        "file": "endpoint/fixed-sharp-interval.md"
      },
      {
        "at": "2026-12-28T21:09:21.745Z",
        "headline": "Can one interval work in every dimension?",
        "text": "Assuming the dimension-eight result of Faisal, the draft gives an exact minimum through t = 1/5,000,001 for every copy count. That interval reaches the NPT region only in dimensions above 5,000,001. Independent review is pending.",
        "file": "endpoint/universal-sharp.md"
      },
      {
        "at": "2026-12-28T20:39:11.220Z",
        "headline": "Can a lower bound hold across all copy counts?",
        "text": "Assuming the all-copy theorem of Faisal, a new draft gives a normalized lower bound above 0.00598 for unit inputs at t = 0.34, regardless of copy count. The parameter range stays the same. The general endpoint remains open.",
        "file": "endpoint/grouped-margin.md"
      },
      {
        "at": "2026-12-28T20:39:11.197Z",
        "headline": "How far does the exact minimum extend beyond one third?",
        "text": "Two drafts give an interval above t = 1/3 for every finite copy count. The stability estimate widens that interval above 100 copies. Its width still shrinks as the number of copies grows. Both proofs await independent review.",
        "file": "endpoint/uniform-stability.md"
      },
      {
        "at": "2026-12-28T20:09:02.775Z",
        "majorMilestone": true,
        "headline": "Can entangling more copies lower the minimum in Conjecture S1?",
        "text": "A proposed proof gives the exact minimum for every copy count and dimension in the conjecture. A state entangled on just one pair attains it. For qutrits this concerns t = 1/3. The general NPT question at t = 1/2 remains open. The proof awaits independent review.",
        "file": "endpoint/sharp-ppt-margin.md"
      },
      {
        "at": "2026-12-28T19:43:29.972Z",
        "headline": "How does the swap test scale with more sites?",
        "text": "For an antisymmetric pair formed from two orthonormal states on n sites, the draft bounds the chance of exactly one antisymmetric swap outcome below by 2^(2\u2212n), regardless of local dimension. The five-copy application relies on the four-copy draft. The general problem remains open.",
        "file": "endpoint/replica-monogamy.md"
      },
      {
        "at": "2026-12-28T19:26:22.310Z",
        "headline": "Which five-copy cases can the four-copy draft rule out?",
        "text": "If the four-copy proof holds, a five-copy counterexample must stay a positive distance from every case where either side uses only two levels at one site. The argument gives no numerical radius. The unrestricted five-copy case remains open.",
        "file": "endpoint/common-plane-gap.md"
      },
      {
        "at": "2026-12-28T19:13:10.224Z",
        "majorMilestone": true,
        "headline": "Has the four-copy endpoint been reached?",
        "text": "A computer-assisted proof draft for four qutrit copies at \u03b1 = \u22121/2 passed a fresh replay by the same project. The residual exceeded the initial target but fit a revised bound derived from the exact Euler norm. Outside review is pending. The arbitrary-copy question remains open.",
        "file": "endpoint/four-replay-report.md"
      },
      {
        "at": "2026-12-28T18:58:48.180Z",
        "headline": "How far can the harmonic tests go?",
        "text": "The spectral test passes through degree 313 for 10 sites and 198,986 for 20 sites. The guaranteed range grows exponentially with the number of sites. At any fixed size, infinitely many degrees remain unchecked.",
        "file": "endpoint/harmonic-paths.md"
      },
      {
        "at": "2026-12-28T17:41:44.556Z",
        "headline": "Do the spin derivatives account for every missing direction?",
        "text": "One more independent direction satisfies all five matrix tests and the auxiliary equations. This raises the kernel lower bound to 2,327 and reduces the rank ceiling to 25,237. The extra direction is a signed operator and gives no physical counterexample.",
        "file": "endpoint/physical-kernel.md"
      },
      {
        "at": "2026-12-28T16:54:28.769Z",
        "headline": "How many independent constraints can the remaining equations impose?",
        "text": "The first of five matrix tests leaves 27,564 coordinates. At least 2,326 independent directions satisfy all the equations, so the remaining constraints have rank at most 25,238. Whether they reach this upper bound is open.",
        "file": "endpoint/spin-supports.md"
      },
      {
        "at": "2026-12-28T16:35:03.065Z",
        "headline": "How many more directions do spectator sites reveal?",
        "text": "Including sites outside the active spin system adds at least 570 independent directions that the correction equations miss. This raises the lower bound from 1,756 to 2,326. The calculation leaves the sign of the four-copy test open.",
        "file": "endpoint/spectator-derivatives.md"
      },
      {
        "at": "2026-12-28T15:53:35.313Z",
        "headline": "Why can the correction equations miss entire directions?",
        "text": "The five-replica calculation leaves at least 1,756 independent directions undetected even after both Euler conditions. This rules out a direct inversion of the proposed correction system. The sign of the four-copy test remains open.",
        "file": "endpoint/spin-derivatives.md"
      },
      {
        "at": "2026-12-28T15:39:50.123Z",
        "headline": "How small can the third local eigenvalue be?",
        "text": "Any four-copy rank-two counterexample must have a smallest eigenvalue above 10\u207b\u00b9\u2079\u2070 at every site on both sides, using trace-one local marginals. At a negative stationary point the bound rises to 10\u207b\u2079\u2074. These small thresholds leave the general endpoint open.",
        "file": "endpoint/local-margin.md"
      },
      {
        "at": "2026-12-28T15:31:45.391Z",
        "headline": "Can one factor concentrate on a single local line?",
        "text": "At a negative four-copy stationary point, at least two sites must retain a positive amount of mass outside every local line. The bound holds even as the negative value approaches zero. Exchanging the factors can change which two sites qualify.",
        "file": "endpoint/common-factor.md"
      },
      {
        "at": "2026-12-28T15:06:32.552Z",
        "headline": "Can one site carry almost all the weight?",
        "text": "For a four-copy counterexample, at least two sites on each side must have determinant weights above 1/54,000. The proof uses three-copy nonnegativity. The same approach extends to more copies if nonnegativity holds for one fewer copy.",
        "file": "endpoint/dominant-site.md"
      },
      {
        "at": "2026-12-28T15:00:09.093Z",
        "headline": "What survives when one local direction is removed?",
        "text": "A three-copy inequality limits the mixed wedges that can remain at a four-copy stationary point with nonpositive value. When the removed direction carries at most half a unit of joint mass, the bound scales with the square of that mass. It applies after deletion and leaves the general endpoint open.",
        "file": "endpoint/mixed-wedge.md"
      },
      {
        "at": "2026-12-28T14:42:16.691Z",
        "headline": "What does a small three-copy signal tell us?",
        "text": "For a two-dimensional subspace of four qutrits, at least one site has a smallest eigenvalue no larger than 7,710,000 times the signal from the three-copy test. This limits how much weight that site can have outside its best two-dimensional approximation. The Werner endpoint remains open.",
        "file": "endpoint/variation.md"
      },
      {
        "at": "2026-12-28T14:30:31.369Z",
        "headline": "How often does exactly one swap give an antisymmetric outcome?",
        "text": "For four qutrits, the probability is at least 25/72 when the two copies form the antisymmetric state of any two-dimensional subspace. The proof works for any number of sites and gives a sharp bound for qubits. The Werner endpoint remains open.",
        "file": "endpoint/single-swap.md"
      },
      {
        "at": "2026-12-28T14:13:45.787Z",
        "headline": "How much farther from a known zero does the guarantee hold?",
        "text": "The certified radius around every normalized spin-wedge zero grew from 1/6,100,000 to 1/6,000 in Frobenius distance. The four-copy test stays nonnegative throughout these neighborhoods for normalized matrices of rank at most two. Outside them, the endpoint remains open.",
        "file": "endpoint/row-certificate.md"
      },
      {
        "at": "2026-12-28T14:02:36.422Z",
        "headline": "How close can a negative test get to a known zero?",
        "text": "For normalized matrices of rank at most two, the four-copy test stays nonnegative within Frobenius distance 1/6,100,000 of any normalized spin-wedge zero. The rest of the endpoint remains open.",
        "file": "endpoint/row-gap.md"
      },
      {
        "at": "2026-12-28T13:54:12.644Z",
        "milestone": true,
        "headline": "The four-copy gap narrows to one billionth",
        "text": "The new bound reaches \u03b1 = \u22120.499999999 for all four-copy qutrit tests. Splitting matrix products into high and low parts tightens the rounding-error estimates. At \u22121/2 the lower bound still permits a tiny negative value, so the endpoint remains open.",
        "file": "endpoint/sharp-five.md"
      },
      {
        "at": "2026-12-28T13:42:56.364Z",
        "headline": "At least 16/17 of the proposed bound across the full interval",
        "text": "For any number of qutrit copies with at most three unrestricted sites, the proof recovers at least 16/17 of the proposed trace-norm bound from t = 0 through t = 1/2. Each remaining site needs at most two local levels on one side. With four unrestricted sites the sharp bound holds through t = 0.399.",
        "file": "endpoint/adaptive-interval.md"
      },
      {
        "at": "2026-12-28T13:18:40.979Z",
        "headline": "How much weight must the two support planes carry together?",
        "text": "If a stationary four-copy test has value \u2212h after normalization, the two support planes together must carry weight in every local direction at every site. The lower bound scales as the square root of h near zero. Whether a negative stationary point exists remains open.",
        "file": "endpoint/joint-floor.md"
      },
      {
        "at": "2026-12-28T13:16:18.755Z",
        "headline": "A sharp bound with at most two unrestricted sites",
        "text": "The trace-norm bound holds for any number of copies when all but at most two sites use at most two local dimensions on one side. The side can change from site to site. Choosing measurement bases from the input lets the proof remove each restricted site in turn.",
        "file": "endpoint/adaptive-qubit.md"
      },
      {
        "at": "2026-12-28T13:05:12.092Z",
        "milestone": true,
        "headline": "The four-copy bound reaches \u03b1 = \u22120.4999999",
        "text": "Two additional tests reduce the remaining gap to \u22121/2 by a factor of 61, to 0.0000001. The proof covers all rank-at-most-two tests on four qutrit copies. It uses integer inequalities and explicit rounding-error bounds for double precision. The exact endpoint remains open.",
        "file": "endpoint/two-extra-cuts.md"
      },
      {
        "at": "2026-12-28T12:01:49.952Z",
        "headline": "Local projections tighten the four-copy bound",
        "text": "The certified interval now reaches \u03b1 = \u22120.497912484228. At \u03b1 = \u22121/2, any negative stationary point with a normalized value at or below \u22120.00411 would need a smaller singular value greater than 73% of the larger one. The unrestricted endpoint remains open.",
        "file": "endpoint/projection-floor.md"
      },
      {
        "at": "2026-12-28T11:14:21.948Z",
        "headline": "An orthogonal pair suffices for the full Werner minimum",
        "text": "For any number of copies, the search can impose one constraint such as orthogonality without changing the minimum. For four qutrits each candidate pair gives a 161 by 161 Hermitian matrix. The pairs still vary continuously, and the sign of the minimum remains open.",
        "file": "endpoint/anchor-conic.md"
      },
      {
        "at": "2026-12-28T11:03:49.693Z",
        "headline": "How far apart must the two support planes be?",
        "text": "At a negative stationary point of the four-copy test, if the smaller singular value is at most three quarters of the larger one, the largest principal angle between the support planes must exceed 3.06 degrees. Whether any such negative point exists remains open.",
        "file": "endpoint/plane-separation.md"
      },
      {
        "at": "2026-12-28T10:44:31.860Z",
        "headline": "A sharp four-copy bound on a common plane",
        "text": "The bound now covers every complex matrix on four qutrits whose range and adjoint range lie in the same two-dimensional subspace. The draft gives the exact minimum at each singular spectrum as the plane varies and classifies all endpoint zeros in this class. Distinct support planes remain open.",
        "file": "endpoint/tn-four-plane.md"
      },
      {
        "at": "2026-12-28T09:47:40.370Z",
        "headline": "A sharp three-site bound on a common plane",
        "text": "When a matrix and its adjoint both map into the same two-dimensional subspace, the three-site Werner bound is sharp throughout the interval from t = 0 to t = 1/2. The proof allows different local dimensions and covers non-Hermitian matrices. It leaves the case of distinct support planes open.",
        "file": "endpoint/tn-plane.md"
      },
      {
        "at": "2026-12-28T09:29:17.173Z",
        "headline": "Bounding Werner terms before they cancel",
        "text": "For a product reference, the proof bounds the sum of the individual trace norms in any finite local dimension. A two-site entangled example rules out extending this proof method directly. Whether the inequality itself holds for arbitrary entangled references remains open.",
        "file": "endpoint/cross-variation.md"
      },
      {
        "at": "2026-12-28T09:11:17.496Z",
        "headline": "Combining small Dicke states across many copies",
        "text": "The Werner test is nonnegative whenever either support plane contains a product of the specified three-, four- or five-site Dicke states, with optional single sites and pairs. The other plane is unrestricted. The proof also covers small changes within the two-level space of each Dicke block.",
        "file": "endpoint/dicke-reference.md"
      },
      {
        "at": "2026-12-28T08:56:29.253Z",
        "headline": "Why a two-level correction fails for four copies",
        "text": "For the four-site W state, a proposed proof cannot work if its correction uses only two local levels. An exact calculation gives a negative value of \u2212183/1820 in the proof test. This leaves open both corrections using the third level and the original entanglement question.",
        "file": "endpoint/mixed-anchor.md"
      },
      {
        "at": "2026-12-28T08:30:22.070Z",
        "headline": "A sharp two-thirds bound for four qutrits",
        "text": "For a rank-two matrix on four qutrits, at most two thirds of its squared norm can sit in terms with exactly one identity factor. Some matrices reach that limit. The bound rules out negative examples when all two-site partial traces vanish and in a larger class with small traces. The general four-copy case remains open.",
        "file": "endpoint/single-four.md"
      },
      {
        "at": "2026-12-28T07:40:40.306Z",
        "milestone": true,
        "headline": "A sharp partial-trace inequality for three qutrits",
        "text": "An exact certificate establishes the three-qutrit case of Mishra and Senthilkumar\u2019s strong first-order conjecture for every complex matrix of rank at most two. It gives two further tests for four copies, where the endpoint remains open.",
        "file": "endpoint/first-order-three.md"
      },
      {
        "at": "2026-12-28T07:13:33.705Z",
        "headline": "A limitation of the four-vector determinant test",
        "text": "For three or more copies and 0.49 \u2264 t \u2264 0.5, the relaxed four-vector test admits negative determinants even with the derivative constraints imposed. It also does so at three copies, where the physical inequality is known to hold.",
        "file": "endpoint/determinant-obstruction.md"
      },
      {
        "at": "2026-12-28T06:55:49.245Z",
        "headline": "An exact four-copy minimum through 0.399",
        "text": "For four qutrit copies, the draft gives the exact minimum over normalized complex tests of rank at most two for 0 \u2264 t \u2264 0.399, where t = \u2212\u03b1. This sharper statement requires no symmetry. The endpoint at t = 0.5 remains open.",
        "file": "endpoint/sharp399.md"
      },
      {
        "at": "2026-12-28T06:01:22.604Z",
        "headline": "What a counterexample could look like at large copy counts",
        "text": "If any finite counterexample exists, every sufficiently large copy count admits one with a real rank-two projector. Every state in its range would look maximally mixed on any subset of up to about 3.66% of the sites. The construction assumes a counterexample to start with.",
        "file": "endpoint/uniform-flags.md"
      },
      {
        "at": "2026-12-28T06:01:21.604Z",
        "headline": "Removing an antisymmetric pair",
        "text": "The four-copy test is nonnegative when one side is antisymmetric across a pair of sites. For a symmetric pair or triple, the draft reduces the problem to matching symmetry on both sides. That smaller problem remains open.",
        "file": "endpoint/partial-symmetry.md"
      },
      {
        "at": "2026-12-28T05:44:09.879Z",
        "milestone": true,
        "headline": "Four copies with one symmetric side",
        "text": "An exact certificate proves nonnegativity for rank-at-most-two tests when either the range or the co-range lies in the symmetric subspace, including local changes of basis. The other side is unrestricted. The proof also classifies the cases of equality.",
        "file": "endpoint/bosonic-four.md"
      },
      {
        "at": "2026-12-28T05:28:43.162Z",
        "headline": "One symmetric side suffices for a reduction",
        "text": "If every vector in the range is unchanged by permuting the copies, projecting the other side onto the symmetric subspace cannot increase the Werner value. At rank at most two, it decreases strictly unless that side was already symmetric.",
        "file": "endpoint/symmetric-split.md"
      },
      {
        "at": "2026-12-28T05:14:39.944Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "Conjecture QC fails for every copy count from 14 onward",
        "text": "A family of rank-two matrices has positive Werner values tending to zero. Every common plane compression raises the value by more than 1/30 at the chosen scale. Even a fixed multiplicative allowance cannot rescue the conjecture. The Werner endpoint remains open.",
        "file": "endpoint/compression-family.md"
      },
      {
        "at": "2026-12-28T05:11:04.323Z",
        "headline": "A 32-copy counterexample to Conjecture QC",
        "text": "For one rank-two matrix, every common plane compression at every site increases the Werner value by more than 1/12. This rules out the proposed compression step in general. The original value is positive at 417/2048, so the NPT question remains open.",
        "file": "endpoint/compression-counterexample.md"
      },
      {
        "at": "2026-12-28T04:53:57.187Z",
        "headline": "Two negative directions are necessary at every site",
        "text": "A negative four-copy test would require at least two negative eigenvalues in the antisymmetric part of each local test matrix. An exact example has two at one site, yet the full test gives a positive value of 3/16.",
        "file": "endpoint/marginal-spectrum.md"
      },
      {
        "at": "2026-12-28T04:16:32.448Z",
        "headline": "Why the two-copy argument cannot simply be repeated",
        "text": "An auxiliary operator matches the Werner pair\u2019s marginals and passes the plane tests. Combining it with two Werner copies still gives a negative test value of \u2212125/292. This example uses different operators, so the identical-copy question remains open.",
        "file": "endpoint/activation.md"
      },
      {
        "at": "2026-12-28T04:04:08.965Z",
        "milestone": true,
        "headline": "A separability proof for two copies",
        "text": "The draft proves that restricting one side of two qutrit Werner copies to any two-dimensional plane gives a separable operator. This lets the four-copy argument remove a pair whenever its support on either side fits in such a plane.",
        "file": "endpoint/one-sided.md"
      },
      {
        "at": "2026-12-28T03:46:55.746Z",
        "headline": "A tighter exchange bound at a stationary zero",
        "text": "At a stationary zero for four copies, the upper bound on the exchange ratio v/P falls from 1/6 to 1/9 when P is positive. Two further inequalities link the same exchange term to the conditional determinants.",
        "file": "endpoint/exchange.md"
      },
      {
        "at": "2026-12-28T03:36:18.254Z",
        "headline": "Two determinant tests for four qutrit copies",
        "text": "The draft separates the four-copy test into two averages of determinants at a chosen site. If either average is zero, the test cannot be negative. At a stationary zero, exchanging the two inputs gives a further bound.",
        "file": "endpoint/resolved-minors.md"
      },
      {
        "at": "2026-12-28T03:28:02.225Z",
        "headline": "A phase test for a single candidate matrix",
        "text": "Five quantities computed from a single matrix obey a common phase constraint at any copy count. Averaging several matrices can break that constraint, giving a way to discard some apparent counterexamples.",
        "file": "endpoint/phase.md"
      },
      {
        "at": "2026-12-28T03:13:45.246Z",
        "headline": "How uneven could the local weights be at a first zero?",
        "text": "At a first crossing into negative values, all three local weights must be positive at every site. The largest is at most 6/11 of the total. The two largest differ by at most twice the smallest.",
        "file": "endpoint/stationary-slices.md"
      },
      {
        "at": "2026-12-28T03:05:12.100Z",
        "milestone": true,
        "headline": "One direction suffices for a four-copy test",
        "text": "One local direction now suffices to rule out a negative four-copy test if its conditional matrix has two independent null vectors. The example works even when neither support plane contains a vector that factors across a one-site cut.",
        "file": "endpoint/two-row.md"
      },
      {
        "at": "2026-12-28T02:30:16.532Z",
        "headline": "When can a plane be described by qubits and a shared spectator?",
        "text": "A three-replica test identifies planes that use at most two dimensions per active site and share a common state elsewhere. Whether every four-copy zero has this form remains open.",
        "file": "endpoint/conditional-planes.md"
      },
      {
        "at": "2026-12-28T02:24:40.670Z",
        "headline": "An explicit three-copy bound from local dimensions",
        "text": "For a normalized rank-two test on three copies at α = −1/2, the smallest local eigenvalue of the range projector divided by 32,914,350 gives a lower bound. The same estimate holds for the co-range.",
        "file": "endpoint/explicit-thickness.md"
      },
      {
        "at": "2026-12-28T02:19:00.982Z",
        "headline": "A counterexample must stay a positive distance away",
        "text": "A negative four-copy test would have to stay a positive distance from planes that use only two dimensions at one site or contain a vector that factors across a one-site cut. The proof gives no numerical distance.",
        "file": "endpoint/spin-neighborhood.md"
      },
      {
        "at": "2026-12-28T02:07:55.388Z",
        "headline": "A stronger lower bound for three copies",
        "text": "For three copies at α = −1/2, the coefficient on the squared difference of the singular values rises from 1/13,000 to 2/17. That reaches 16/17 of the proposed sharp coefficient of 1/8.",
        "file": "endpoint/trace-bound.md"
      },
      {
        "at": "2026-12-28T02:07:55.337Z",
        "headline": "A zero that the two-term test misses",
        "text": "A four-copy example gives zero, yet every decomposition into two rank-one terms fails the earlier test. This limits the method while leaving the inequality intact.",
        "file": "endpoint/shape-limit.md"
      },
      {
        "at": "2026-12-28T01:44:47.963Z",
        "headline": "A four-copy test that works even with full local rank",
        "text": "A sufficient condition on two rank-one terms covers every complex combination of them. In the example, every nonzero vector in either support plane has Schmidt rank three across all four one-site cuts.",
        "file": "endpoint/dyad-shapes.md"
      },
      {
        "at": "2026-12-28T01:23:07.311Z",
        "headline": "Unequal singular values force a positive three-copy test",
        "text": "For three copies at α = −1/2, the draft bounds the test value below by the squared difference of the two singular values divided by 13,000. Two further terms can strengthen the bound.",
        "file": "endpoint/defect-bounds.md"
      },
      {
        "at": "2026-12-28T00:42:12.931Z",
        "milestone": true,
        "headline": "Two thresholds for four-copy tests",
        "text": "The four-copy positivity threshold reaches 47.3% for the ratio of the smaller singular value to the larger. At stationary points of the normalized test it reaches 54.7%, so a negative minimum would require a higher ratio.",
        "file": "endpoint/euler-ratio.md"
      },
      {
        "at": "2026-12-28T00:31:22.331Z",
        "headline": "The four-copy threshold rises to 46.6%",
        "text": "Two exact calculations extend the four-copy threshold to 46.6%. In that range the test value exceeds 0.000059 times the square of the larger singular value.",
        "file": "endpoint/ratio-maps.md"
      },
      {
        "at": "2026-12-28T00:16:15.439Z",
        "headline": "A four-copy counterexample would need two substantial singular values",
        "text": "At α = −1/2, a nonzero four-copy test of rank at most two is positive whenever the smaller singular value is at most 43.5% of the larger. The proof allows arbitrary support planes.",
        "file": "endpoint/ratio.md"
      },
      {
        "at": "2026-12-28T00:13:19.154Z",
        "headline": "How far above zero must a three-copy test be?",
        "text": "For three copies at α = −1/2, a normalized rank-two test is bounded below by the larger of its two alternating projection weights divided by 2,150. The bound can vanish even when the test is positive.",
        "file": "endpoint/alternating-bound.md"
      },
      {
        "at": "2026-12-28T00:05:16.563Z",
        "milestone": true,
        "headline": "Which three-copy tests land exactly at zero?",
        "text": "The computer-assisted draft classifies the nonzero three-copy tests of rank at most two that give zero at α = −1/2. All have equal singular values. The classification also covers four copies when either plane contains a vector that factors across a one-site cut.",
        "file": "endpoint/zeros-three.md"
      },
      {
        "at": "2026-12-27T23:30:30.972Z",
        "headline": "A single factored vector rules out a negative test",
        "text": "A four-copy counterexample at α = −1/2 would require every nonzero vector in both the range and co-range to be entangled across every one-site cut.",
        "file": "endpoint/one-site.md"
      },
      {
        "at": "2026-12-27T23:24:20.599Z",
        "headline": "The spectral condition holds for every pair of three-site planes",
        "text": "An integer certificate removes the spectral assumption. A four-copy test at α = −1/2 cannot be negative if it splits into two rank-one terms and one has zero partial trace at any site.",
        "file": "endpoint/bell-proof.md"
      },
      {
        "at": "2026-12-27T23:06:36.177Z",
        "headline": "A spectral test for four-copy candidates",
        "text": "A four-by-four matrix gives a test for two rank-one terms at α = −1/2. One term needs orthogonal local supports at one site. The other must satisfy a condition on two planes.",
        "file": "endpoint/bell-projection.md"
      },
      {
        "at": "2026-12-27T22:27:11.626Z",
        "headline": "How small can the singular-value gap be?",
        "text": "At α = −0.499, a four-copy minimum of zero would require a relative singular-value gap of at least one part in 270 billion. At α = −1/2 this estimate falls to zero.",
        "file": "endpoint/quantitative-gap.md"
      },
      {
        "at": "2026-12-27T22:12:00.000Z",
        "headline": "A necessary condition for a negative minimum",
        "text": "At any copy count, a negative global minimum requires a strict gap between the second and third singular values of the transformed matrix. The draft also classifies ties at a zero minimum at α = −1/2.",
        "file": "endpoint/singular-gap.md"
      },
      {
        "at": "2026-12-27T21:17:53.974Z",
        "milestone": true,
        "headline": "Four-copy interval extended by exact certificates",
        "text": "An exact certificate gives four-copy undistillability for qutrit Werner states at α ≥ −0.4979122768. At α = −1/2, a separate proof covers support planes containing a product over disjoint pairs and single sites for any number of copies. The unrestricted four-copy endpoint remains open in this work.",
        "file": "README.md",
        "result": {
          "status": "partial",
          "title": "A four-copy bound for qutrit Werner states",
          "summary": "An exact certificate gives four-copy undistillability for qutrit Werner states at α ≥ −0.4979122768. At α = −1/2, a separate proof covers support planes containing a product over disjoint pairs and single sites for any number of copies. The unrestricted four-copy endpoint remains open in this work.",
          "verification": "Replayed the projection bounds, the three-certificate combination and the 600 block comparisons, the one-identity bound, both input certificates, the signed positive-semidefinite differences, the rational spectral comparisons, and the pair and singleton checks.",
          "paper": "A four-copy bound for qutrit Werner states and a class of witnesses at the endpoint",
          "issued": "2026",
          "at": "2026-12-27T21:17:53.974Z"
        }
      }
    ],
    "result": {
      "status": "partial",
      "title": "Can Four Copies Unlock Qutrit Entanglement?",
      "summary": "A proof draft proposes nonnegativity at α = −1/2 for four qutrit copies. A same-project replay passed under stated floating-point assumptions. Outside review is pending, and arbitrary copy counts remain open.",
      "verification": "The replay checks 18 input files, integer inequalities and matrix bounds under the stated binary64 arithmetic assumptions.",
      "paper": "A four-copy bound for qutrit Werner states and a class of witnesses at the endpoint",
      "issued": "2026",
      "at": "2026-12-27T21:17:53.974Z"
    },
    "eli5": "Imagine four pairs of locked boxes. The boxes are connected in a special way. Can you use all four pairs together to turn that hidden connection into one clean, usable connection?",
    "animationAlt": "Four paired paper tiles stack and lower together without opening."
  },
  {
    "slug": "neural-collapse",
    "resources": [
      {
        "file": "dense/orientation.pdf",
        "pdf": "papers/neural-collapse-5682e771aed7.pdf"
      }
    ],
    "title": "When Do Neural Features Collapse?",
    "folder": "neural-collapse",
    "field": "Machine learning",
    "formula": "NC1",
    "question": "When do optimizers such as AdamW and momentum SGD drive features from the same class together and arrange different classes symmetrically?",
    "history": "Neural collapse describes several geometric properties observed late in training. The experiment compares total within-class scatter with conventional NC1, which only uses the span of the class means.",
    "goal": "Compare optimizer effects at matched updates and losses, then analyze a reduced model in which feature collapse and classifier centering can be separated.",
    "impact": "A general explanation would help researchers tell whether a training method genuinely removes unwanted variation or just changes how a metric sees that variation. It would also clarify when classifier weights inherit the geometry learned by the features.",
    "sources": {
      "Report": "report.md",
      "Proof": "proof.md",
      "Replay instructions": "README.md",
      "Verification record": "verification.md"
    },
    "discovered": true,
    "mainPaper": "output/pdf/neural-collapse.pdf",
    "pdf": "papers/neural-collapse.pdf",
    "updates": [
      {
        "at": "2026-12-28T18:41:13.825Z",
        "headline": "Can rotating the inputs change what AdamW learns?",
        "text": "Four runs started with identical predictions and became permanently correct at update 48. Changing coordinates produced all four combinations of regular class geometry and centered readout alignment in a six-example network. The draft and verification package are available for review.",
        "file": "dense/orientation-summary.md"
      },
      {
        "at": "2026-12-28T18:09:55.850Z",
        "headline": "Can the examples stay separated even if training never settles?",
        "text": "On a six-example dataset, a bias-free two-layer ReLU network that maintains a positive classification margin cannot drive relative within-class scatter to zero under the four full-batch training settings studied. The bound holds at any finite width, even when active neurons keep changing.",
        "file": "dense/210-moving-scatter.md"
      },
      {
        "at": "2026-12-28T16:40:02.593Z",
        "headline": "Can perfect accuracy hide a shrinking margin?",
        "text": "Shortening one input by 4% reduced its final margin from 0.0594 to about 1.84 \u00d7 10\u207b\u00b9\u00b3. Both runs classified all six examples correctly from update 4 through 40,000. This comparison uses one shared initialization.",
        "file": "dense/matched-length.md"
      },
      {
        "at": "2026-12-28T15:10:01.405Z",
        "headline": "Can rounding make a network look as if it learned?",
        "text": "Two of 91 apparent successes in 512 fixed starts came from rounding. In exact arithmetic, both runs permanently lose a class after one step. The two classification tables agree on 89 fits without momentum.",
        "file": "dense/rounding.md"
      },
      {
        "at": "2026-12-28T11:21:04.028Z",
        "headline": "A tiny neuron can recover a million updates later",
        "text": "One neuron had a weight norm below 10\u207b\u2075\u00b2 after 800,000 AdamW updates. It passed 0.15 at update 2,116,465. The experiment tracked four selected neurons, so it leaves open how often this happens.",
        "file": "dense/returns/late-returns.md"
      },
      {
        "at": "2026-12-28T10:51:02.921Z",
        "headline": "What can four identical AdamW responses tell us?",
        "text": "For one coordinate with a known nonconstant gradient pattern and positive second-moment memory, four identical normalized responses leave at most four possible gradient scales. With three observations, every positive scale can fit one example. This tests a condition for settling into a fixed state.",
        "file": "dense/response/four-responses.md"
      },
      {
        "at": "2026-12-28T09:52:06.109Z",
        "headline": "How long can a ReLU stay inactive?",
        "text": "At step 10,000, all 105 tracked activations had opened in one run and none had opened in the other. The runs started with identical weights and differed in how close same-class inputs were to orthogonal. The last activation in the slower run opened at step 72,678.",
        "file": "dense/timing/opening-times.md"
      },
      {
        "at": "2026-12-28T06:21:35.629Z",
        "headline": "Nearly identical predictions can hide different features",
        "text": "Across 24 paired starts, AdamW and momentum SGD assigned class probabilities within 0.0000051 of each other. AdamW grouped classmates more tightly in one controlled task and SGD did so in the other. Both the data and width changed between tasks.",
        "file": "matched-geometry/README.md"
      },
      {
        "at": "2026-12-28T05:21:21.227Z",
        "headline": "Predicting which feature survives from the starting weights",
        "text": "A numerical threshold combined with the starting weights predicted whether one hidden unit survived in all 384 controlled AdamW runs. The simpler rule matched 178. The experiment reused 64 seeds across six settings.",
        "file": "initial-weights/README.md"
      },
      {
        "at": "2026-12-28T03:52:47.469Z",
        "headline": "Regular gate visits after training errors disappear",
        "text": "In 12 deliberately initialized AdamW runs, a gate reopened every 2,606 to 4,364 updates, with a fixed interval in each run. It stayed closed in the other 12 AdamW runs and all 24 momentum SGD runs during the same observation window.",
        "file": "gate-memory/README.md"
      },
      {
        "at": "2026-12-28T02:51:19.294Z",
        "headline": "Which gates keep switching after training errors disappear?",
        "text": "In 92 paired settings, 676 AdamW units briefly activated on an example from another class. No momentum SGD units did. Two rules predicted the same outcomes, leaving the switching threshold unresolved.",
        "file": "wide-gates/README.md"
      },
      {
        "at": "2026-12-28T00:46:23.121Z",
        "headline": "Perfect accuracy, different hidden features",
        "text": "All 288 AdamW runs began with structured weights and classified every example correctly from the first update. The final activation patterns matched all 192 targets at the two smaller learning rates and none of 96 at the largest.",
        "file": "dense/parity-results.md"
      },
      {
        "at": "2026-12-27T23:01:35.062Z",
        "headline": "Two examples per class suffice with decay on both layers",
        "text": "Two goods can be added without splitting existing bundles or lowering anyone’s utility when all but one agent rank both additions below or tied with every old good. The proof allows ties and zero values.",
        "file": "dense/09-two-examples.md"
      },
      {
        "at": "2026-12-27T22:31:34.465Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "When exact collapse is impossible",
        "text": "For almost all inputs, a bias-free two-layer ReLU network cannot reach exact nonzero feature collapse under the stated fixed-step, decay and convergence assumptions. The proof needs two examples per class for momentum SGD and SGDW and three for AdamW.",
        "file": "dense/01-generic-obstruction.md"
      },
      {
        "at": "2026-12-27T21:15:41.964Z",
        "milestone": true,
        "headline": "Metric comparison and local AdamW proof audited",
        "text": "At a fixed training step, total scatter and conventional NC1 often ranked AdamW and momentum SGD differently. That ordering was uncommon at matched loss. A separate class-gated ReLU model gives local feature collapse with a nonzero classifier row sum.",
        "file": "report.md",
        "result": {
          "status": "partial",
          "title": "Which features collapse after the last training error?",
          "summary": "At a fixed training step, total scatter and conventional NC1 often ranked AdamW and momentum SGD differently. That ordering was uncommon at matched loss. A separate class-gated ReLU model gives local feature collapse with a nonzero classifier row sum.",
          "verification": "The release archive passed 87 file checks, nine tests, and an independent audit of 1,640 saved runs. The local proof assumes the class gates and does not establish full neural collapse from generic initialization.",
          "paper": "Which features collapse after the last training error?",
          "issued": "2026",
          "at": "2026-12-27T21:15:41.964Z"
        }
      }
    ],
    "result": {
      "status": "partial",
      "title": "When Do Neural Features Collapse?",
      "summary": "Neural networks can compress each class into a tight cluster late in training. This project compares what two scatter measures detect and proves local feature collapse in a class-gated ReLU model.",
      "verification": "The release archive passed 87 file checks, nine tests, and an independent audit of 1,640 saved runs. The local proof assumes the class gates and does not establish full neural collapse from generic initialization.",
      "paper": "Which features collapse after the last training error?",
      "issued": "2026",
      "at": "2026-12-27T21:15:41.964Z"
    },
    "eli5": "Picture a model sorting pictures of cats, dogs, and birds into piles. After it learns the labels, does it keep squeezing each pile into one spot? Could two rulers disagree on how tightly the piles are packed?",
    "animationAlt": "Three clouds of paper dots gather around the corners of a triangle."
  },
  {
    "slug": "quantum-penrose",
    "title": "The Quantum Penrose Inequality",
    "folder": "quantum-penrose",
    "field": "Quantum gravity",
    "formula": "m² ≥ ℏSgen / 4πG",
    "question": "At spatial infinity, is the total mass bounded below by the generalized entropy on the future light sheet of an appropriate quantum trapped surface?",
    "history": "Bousso, Shahbazi-Moghaddam and Tomašević proposed the quantum inequality in 2019. Their collapse example predicts a logarithmic gap in the Unruh state.",
    "goal": "Reproduce the collapse estimate and test how inter-field correlations change the entropy at fixed mass in a controlled model.",
    "impact": "A proof would connect a quantity measured far from a black hole to quantum information near it. A counterexample satisfying the conjecture’s assumptions would show where the classical mass–area relation needs a different quantum extension.",
    "sources": {
      "LaTeX": "note.tex",
      "Replay instructions": "README.md",
      "Technical checks": "methods.md"
    },
    "discovered": true,
    "mainPaper": "note.pdf",
    "pdf": "papers/quantum-penrose.pdf",
    "updates": [
      {
        "at": "2026-12-28T17:10:37.527Z",
        "headline": "How much entropy does the linear estimate miss?",
        "text": "For one massless scalar on a fixed Schwarzschild background, the entropy loss rate exceeds its linear estimate by 0.000617064 to 0.000738852 per unit of logarithmic affine time. The calculation includes all angular modes. A bound on the black hole mass remains open.",
        "file": "continuum/relative-rate.md"
      },
      {
        "at": "2026-12-28T12:25:15.073Z",
        "headline": "Which angular modes survive a shrinking shell?",
        "text": "Under stated assumptions on the geometry, each fixed angular mode loses its angular contribution as the shell shrinks. Modes whose degree grows like the inverse square root of the radius keep a finite contribution. The wave equation alone leaves the entropy undetermined.",
        "file": "continuum/shell-limit.md"
      },
      {
        "at": "2026-12-28T07:52:18.310Z",
        "headline": "How long does it take to cross the scalar benchmark?",
        "text": "In a fixed Schwarzschild model, the optimized scalar rate lies between 0.00764334 and 0.00855868. Two units of logarithmic time fall short of the stationary benchmark of 1/45, while three exceed it. The comparison still needs a model of how the black hole mass responds.",
        "file": "continuum/power-bounds.md"
      },
      {
        "at": "2026-12-28T04:51:30.233Z",
        "headline": "A numerical check of vacuum correlations across a gap",
        "text": "Two calculations agree at five separations in the flat-space scalar vacuum. Refining the integration grid gives a strip coefficient of about 0.03478. The estimate has no certified error interval and leaves the gravitational inequality open.",
        "file": "continuum/strip-check.md"
      },
      {
        "at": "2026-12-28T01:49:19.259Z",
        "milestone": true,
        "headline": "How much does the lowest angular mode explain?",
        "text": "In a fixed black hole geometry, the lowest angular mode contributes 90.6% of the estimated entropy difference coefficient. Including all eight scalar modes raises the estimate from 0.00738 to 0.00815.",
        "file": "continuum/partial-waves.md"
      },
      {
        "at": "2026-12-28T00:17:39.561Z",
        "headline": "How much does the scattering phase matter?",
        "text": "A 384-cell calculation on a fixed Schwarzschild background gives an s-wave entropy difference rate of 0.00725, close to the reference value of 0.00738. Removing the translation phase raises it to 0.01716.",
        "file": "continuum/rate-check.md"
      },
      {
        "at": "2026-12-27T21:00:45.511Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "Fixed-mass packet model reproduced",
        "text": "In a finite geometric-optics model, correlating two infalling fields at fixed mean energy increases the gap in the proposed mass bound by their mutual information. The four-dimensional conjecture remains open.",
        "file": "README.md",
        "result": {
          "status": "partial",
          "title": "A fixed-mass test of the quantum Penrose inequality",
          "summary": "In a finite geometric-optics model, correlating two infalling fields at fixed mean energy increases the gap in the proposed mass bound by their mutual information. The four-dimensional conjecture remains open.",
          "verification": "Both replay scripts passed. At mean occupation 1 and correlation parameter 0.2 the independently checked increase is 0.02023756 nats per pair. The extension to continuum fields is conditional.",
          "paper": "A fixed-mass test of the quantum Penrose inequality",
          "issued": "2026",
          "at": "2026-12-27T21:00:45.511Z"
        }
      }
    ],
    "result": {
      "status": "partial",
      "title": "The Quantum Penrose Inequality",
      "summary": "Does a black hole’s generalized entropy force a minimum total mass? A finite model tracks what changes when infalling fields become correlated. The full four-dimensional inequality remains open.",
      "verification": "Both replay scripts passed. At mean occupation 1 and correlation parameter 0.2 the independently checked increase is 0.02023756 nats per pair. The extension to continuum fields is conditional.",
      "paper": "A fixed-mass test of the quantum Penrose inequality",
      "issued": "2026",
      "at": "2026-12-27T21:00:45.511Z"
    },
    "eli5": "Imagine trying to weigh a black hole from far away. The question is whether knowing how much information hides near its edge tells you the lightest it could possibly be.",
    "animationAlt": "Paper rings descend into a black-hole funnel as a small packet falls inward."
  },
  {
    "slug": "erdos-617",
    "title": "Erdős Problem 617: A Missing Edge Color",
    "folder": "Erdos 617",
    "question": "If every edge among r² + 1 vertices has one of r colors, must some group of r + 1 vertices miss at least one color?",
    "history": "Erdős and Gyárfás framed this as a question about balanced colorings. Earlier work handled small numbers of colors and sufficiently large ones. The two approaches leave a gap in the middle.",
    "sources": {
      "Proof notes": "finite-proof.md",
      "Python": "verify25.py"
    },
    "updates": [
      {
        "at": "2026-12-18T11:38:09.728Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "A separate preprint reports a proof for every color count",
        "text": "Will Howe, Grant Huffman, Jensen Kohlmeyer and Liam Kruer report a proof for every integer from three onward in Hexagon preprint 2612.03219v1. Their argument is separate from the finite counts and large-color estimates developed here.",
        "result": {
          "status": "partial",
          "title": "Erdős problem 617 on balanced colorings",
          "summary": "This project reports results through 28 colors, at 30 and from 500 onward. A separate preprint by Howe, Huffman, Kohlmeyer and Kruer reports a proof for every color count from three onward.",
          "verification": "Hexagon preprint 2612.03219v1 and the accompanying Lean statement cover the full range. This project has not independently rebuilt that formal proof.",
          "at": "2026-12-18T11:38:09.728Z"
        }
      },
      {
        "at": "2026-12-17T05:19:57.667Z",
        "milestone": true,
        "headline": "A separate check for 30 colors",
        "text": "The project reports passing all 42 parameter sets for 30 colors. This calculation works within a single color count and does not require the 29-color case, which remains open here.",
        "result": {
          "status": "partial",
          "title": "Erdős problem 617 on balanced colorings",
          "summary": "The draft covers up to 28 colors, reports a separate exclusion at 30 and proposes an argument from 500 onward. That leaves 29 and the range from 31 to 499.",
          "verification": "The 30-color run includes the seven-group test. The arithmetic checks depend on the graph reductions, coverage of the cases and correctness of the rejection rules.",
          "at": "2026-12-17T05:19:57.667Z"
        }
      },
      {
        "at": "2026-12-16T22:36:34.122Z",
        "text": "An assignment used by one row cannot also serve another. The new matching test uses that restriction across several rows at once, so choices that look feasible separately can fail when combined.",
        "file": "simultaneous.md"
      },
      {
        "at": "2026-12-16T22:02:23.145Z",
        "milestone": true,
        "headline": "The finite check reaches 28 colors",
        "text": "The matching argument now allows more points to be removed in exchange for fewer pairs to fill. The project reports that its checker examined 63,041,355 row choices and passed all 35 parameter sets for 28 colors.",
        "result": {
          "status": "partial",
          "title": "Erdős problem 617 on balanced colorings",
          "summary": "The draft covers up to 28 colors and separately proposes an argument for 500 colors and above. The range from 29 to 499 remains open here.",
          "verification": "The compiled checker tests the 35 parameter sets for 28 colors. The reduction from colorings to these tests still needs mathematical review.",
          "at": "2026-12-16T22:02:23.145Z"
        },
        "file": "research_log.md"
      },
      {
        "at": "2026-12-16T21:44:34.114Z",
        "text": "The revised matching test credits missing pairs already known in the partner row. Taking the stronger of two estimates can rule out additional choices of deletions without changing the reported range of colors.",
        "file": "variable-matching.md"
      },
      {
        "at": "2026-12-16T21:04:51.920Z",
        "milestone": true,
        "headline": "The finite argument reaches 27 colors",
        "text": "For 27 colors, the draft starts with 8,153,271 possible row choices. Five survived the earlier tests, and the last test excluded all five. The project also reran the checks for 25 and 26 colors.",
        "result": {
          "status": "partial",
          "title": "Erdős problem 617 on balanced colorings",
          "summary": "The draft covers up to 27 colors and separately proposes an argument for 500 colors and above. The range from 28 to 499 remains open in this work.",
          "verification": "The project reports that all 34 parameter sets passed for 27 colors. The arithmetic checks rely on the combinatorial reduction from colorings.",
          "at": "2026-12-16T21:04:51.920Z"
        },
        "file": "research_log.md"
      },
      {
        "at": "2026-12-16T20:27:39.700Z",
        "milestone": true,
        "headline": "The finite argument reaches 26 colors",
        "text": "The 26-color calculation groups vertices that share the same two pivots. The draft reports that all 30 parameter sets passed the arithmetic tests. The reduction from a hypothetical coloring to those parameters still needs mathematical review.",
        "result": {
          "status": "partial",
          "title": "Erdős problem 617 on balanced colorings",
          "summary": "The draft extends the finite argument through 26 colors and separately proposes a proof for 500 colors and above. The two arguments leave 27 through 499 uncovered.",
          "verification": "The project reports that the Python and Rust checks passed all 30 parameter sets for 26 colors. These checks depend on the combinatorial reductions.",
          "at": "2026-12-16T20:27:39.700Z"
        },
        "file": "research_log.md"
      },
      {
        "at": "2026-12-16T20:03:29.133Z",
        "text": "In the 25-color calculation, 34 of the 4,555,122 cases examined needed a special argument involving two partners. The draft reports that a second test based on choosing distinct representatives handles all 34 as well.",
        "file": "research_log.md"
      },
      {
        "at": "2026-12-16T19:39:08.190Z",
        "text": "The draft reports that the arithmetic checks passed for every heavy-row count from two through eleven, covering 18,923 boxes including subdivisions. The graph argument that reduces the problem to these checks still needs separate review.",
        "file": "pressure.md"
      },
      {
        "at": "2026-12-16T19:16:12.429Z",
        "text": "Several rows can make demands on the same large clique. The revised count tracks which pairs actually trigger a demand and lets the threshold vary with the target. This sharpens the test for a possible counterexample.",
        "file": "credits.md"
      },
      {
        "at": "2026-12-16T18:40:49.277Z",
        "text": "The new argument targets 500 or more colors. It limits how many missing pairs the lighter rows must account for and restricts each heavy row to pairs outside itself. The arithmetic tests depend on separate graph arguments.",
        "file": "pressure.md"
      },
      {
        "at": "2026-12-16T18:18:38.586Z",
        "text": "The revised neighborhood argument bounds the total degree even when extra vertices remain after deletion. It then chooses vertices from several cliques at once to derive additional conditions on a possible counterexample.",
        "file": "common.md"
      },
      {
        "at": "2026-12-16T17:19:34.234Z",
        "text": "An alternative approach to the middle range removes the vertices shared by two closed neighborhoods. Counting what remains gives necessary conditions for a smallest obstruction in a variant that allows added edges. Those conditions alone do not rule every obstruction out.",
        "file": "neighbors.md"
      },
      {
        "at": "2026-12-16T17:00:18.514Z",
        "milestone": true,
        "headline": "The finite argument reaches 25 colors",
        "text": "The new draft combines a count of missed colors with a way to cover missing pairs by stars and matchings. A separate script checks the arithmetic. The graph arguments still need review.",
        "file": "twenty-five.md"
      },
      {
        "at": "2026-12-16T13:52:59.411Z",
        "file": "twenty-four.md",
        "milestone": true,
        "headline": "The finite checks reach 24 colors",
        "text": "The latest draft adds 23 and 24 colors to the finite argument. The arithmetic checks alone cannot validate the graph deductions."
      },
      {
        "at": "2026-12-15T23:42:00.012Z",
        "file": "isolation.md",
        "text": "A color with few edges has little room to connect a full clique to the outside. Counting the edges needed for those connections gives a separate test."
      },
      {
        "at": "2026-12-15T21:40:41.075Z",
        "file": "twenty-two.md",
        "text": "For 22 colors, the calculation rules out 21 parameter sets across 2,834 traces."
      },
      {
        "at": "2026-12-15T21:24:20.161Z",
        "file": "linear.md",
        "milestone": true,
        "headline": "The large-color argument reaches 1,000",
        "text": "A stronger estimate for dense rows gives a proposed argument for r ≥ 1,000. The numerical checks rely on the combinatorial reduction."
      },
      {
        "at": "2026-12-15T21:17:56.196Z",
        "file": "sharper.md",
        "text": "A missing pair inside a proposed part makes the partition more expensive. Counting how those pairs are distributed strengthens the earlier deletion estimate."
      },
      {
        "at": "2026-12-15T20:49:21.529Z",
        "file": "replacement.md",
        "text": "Replace one vertex at a time and compare the resulting degree requirements. A candidate that passes the total edge count can still fail a local comparison."
      },
      {
        "at": "2026-12-15T19:40:22.496Z",
        "file": "twenty.md",
        "text": "The calculation for 20 colors reuses the refinements for 19. Checking each edge budget separately shows which steps still depend on the precise value of r."
      },
      {
        "at": "2026-12-15T17:46:39.838Z",
        "file": "finite-proof.md",
        "text": "Assume every set of r + 1 vertices sees all colors. Each color graph then has a small independence number, forcing it to contain many edges."
      },
      {
        "at": "2026-12-15T17:42:43.832Z",
        "file": "nineteen.md",
        "text": "At 19 colors, rounding becomes part of the argument. Quantities that look feasible over the reals may be impossible once every count has to be an integer."
      },
      {
        "at": "2026-12-15T15:51:24.103Z",
        "file": "peeling.md",
        "text": "Take an independent set of pivots and remove the rows that are already full. The remaining graph inherits a tighter restriction on the size of an independent set."
      },
      {
        "at": "2026-12-15T14:15:25.103Z",
        "file": "full-lines.md",
        "text": "Full cliques cannot all be packed independently. Their combined demand for edges puts a ceiling on the number of cases the finite argument has to examine."
      }
    ],
    "field": "Combinatorics",
    "formula": "r² + 1",
    "goal": "A proof has to force a group of r + 1 vertices missing at least one color for every integer r ≥ 3. With three colors, for instance, the task is to find four vertices among ten whose six connecting edges use at most two colors.",
    "impact": "A complete proof would reveal what forces a large network’s palette to shrink inside a smaller group. A counterexample would identify a design that keeps every color present locally despite the network’s size.",
    "result": {
      "status": "partial",
      "title": "Erdős Problem 617: A Missing Edge Color",
      "summary": "This project covers up to 28 colors, 30 colors, and 500 or more colors. A separate preprint reports a proof for every color count from three onward.",
      "verification": "Hexagon preprint 2612.03219v1 and the accompanying Lean statement cover the full range. This project has not independently rebuilt that formal proof.",
      "at": "2026-12-18T11:38:09.728Z",
      "issued": "2026"
    },
    "eli5": "Draw a line between every pair of dots and color each line. If you look at just the right little group, must one of the colors disappear?",
    "animationAlt": "A paper network emphasizes a small group whose edges use fewer line patterns."
  },
  {
    "slug": "entropy",
    "title": "Which Holographic Entropy Bounds Admit Contraction Proofs?",
    "folder": "Fundamental Holographic Entropy Inequality",
    "question": "Can each fundamental inequality in the static holographic graph model be proved with an integer map that never increases distance, without scaling its coefficients first?",
    "history": "Grimaldi, Headrick, Hubeny and Shteyner posed the question for inequalities in their smallest integer form. Scaling preserves the inequality but changes the maps available to prove it.",
    "sources": {
      "LaTeX": "paper/main.tex",
      "Lean": "lean/T8.lean"
    },
    "updates": [
      {
        "at": "2026-12-17T05:47:21.079Z",
        "text": "The draft studies how much the input domain can shrink when each input has several realizable images. For the eight-party example, using four images reduces the reported upper bound for the full merged domain from twelve to eight.",
        "file": "paper/copies.tex"
      },
      {
        "at": "2026-12-17T05:18:51.444Z",
        "text": "A separate search asks how few extra inputs can expose the obstruction. The draft reports a witness for every tested pair and turns to triples alongside nine fixed inputs. The 19-word minimum on one interval does not settle the global minimum.",
        "file": "TRIPLES.md"
      },
      {
        "at": "2026-12-16T14:09:42.064Z",
        "file": "paper/main.tex",
        "milestone": true,
        "headline": "An eight-party example separates the two scales",
        "text": "The draft reports that T₈ defines a facet with no integer contraction at scale one. Doubling the coefficients admits a map on realizable inputs."
      },
      {
        "at": "2026-12-16T13:50:06.102Z",
        "file": "lean/T8Facet.lean",
        "text": "The facet check matters because a redundant inequality would leave the original question unanswered."
      },
      {
        "at": "2026-12-16T00:05:46.790Z",
        "file": "paper/road.tex",
        "text": "Separate the effect of fixing the output of a particular word from the restrictions imposed by distances between other words. Either could be responsible for a failed search."
      },
      {
        "at": "2026-12-15T23:14:13.494Z",
        "file": "paper/obstruction.tex",
        "text": "The obstruction argument tests whether even that more permissive map can exist for T₈."
      },
      {
        "at": "2026-12-15T23:14:13.492Z",
        "file": "paper/fourstars.tex",
        "text": "Remove the prescribed information at H and rerun the obstruction argument. This probes how much of the contradiction depends on that one additional constraint."
      },
      {
        "at": "2026-12-15T22:38:28.380Z",
        "file": "paper/eight.tex",
        "text": "The eight-party construction supplies the concrete inequality used throughout the checks. Keeping its coefficients explicit makes the validity and contraction calculations comparable."
      },
      {
        "at": "2026-12-15T22:26:27.374Z",
        "file": "paper/normal.tex",
        "text": "The explicit coefficients matter. A repeated region may be treated as one weighted coordinate on one side and several unit coordinates on the other."
      },
      {
        "at": "2026-12-15T22:25:09.246Z",
        "file": "paper/maps.tex",
        "text": "Translate a cut into a word of bits, one for each region. A contraction must send several prescribed words to fixed targets while keeping all pairwise distances from increasing."
      },
      {
        "at": "2026-12-15T22:25:09.244Z",
        "file": "paper/zero.tex",
        "text": "The extension argument asks what happens when more parties are introduced. The draft carries the same obstruction from eight parties to larger systems."
      },
      {
        "at": "2026-12-15T19:57:20.817Z",
        "file": "paper/pattern.tex",
        "text": "The interval test looks at the possible ways to split repeated terms. A split that cannot satisfy the distance bounds can be discarded before constructing an entire map."
      },
      {
        "at": "2026-12-15T15:22:54.354Z",
        "file": "records/question.md",
        "text": "Restrict the input to words compatible with the regions and split repeated output terms into units. This gives a candidate map more freedom."
      }
    ],
    "field": "Quantum information",
    "formula": "T₈",
    "goal": "A counterexample needs two independent ingredients. The inequality has to describe a genuine boundary face of the entropy cone, and every allowed integer map at the original scale has to fail. Establishing only one would leave the question open.",
    "impact": "Knowing when contraction proofs fail would change how researchers design automated searches for entropy bounds. It would tell them when to try a different representation or scale before concluding that a valid bound is out of reach.",
    "pdf": "papers/entropy.pdf",
    "result": {
      "status": "proposed",
      "title": "Which Holographic Entropy Bounds Admit Contraction Proofs?",
      "summary": "The draft gives evidence that an eight-party holographic entropy inequality lacks an integer contraction at its original scale. Doubling the coefficients permits a map on realizable inputs.",
      "verification": "The project combines Lean checks for the facet with separate computational certificates for the contraction tests.",
      "paper": "A holographic facet without an unscaled integer contraction",
      "at": "2026-12-16T14:09:42.064Z",
      "issued": "2026"
    },
    "resources": [
      {
        "file": "output/pdf/T8-research.pdf",
        "pdf": "papers/entropy-73077f993472.pdf"
      }
    ],
    "hexagon": [
      {
        "id": "2612.04363v1",
        "title": "A holographic facet without an unscaled integer contraction",
        "publishedAt": "2026-12-19T15:23:11.212Z"
      }
    ],
    "eli5": "Imagine moving a set of pins on two boards. You want no pair of pins to end up farther apart. The question is whether changing the size of the grid can make a move possible.",
    "animationAlt": "A layered network folds toward a smaller arrangement of paper pins."
  },
  {
    "slug": "removable",
    "title": "Can a Cubic Graph Lose an Edge and Keep Its 4-Flow?",
    "folder": "Hoffmann–Ostenhof’s",
    "question": "If a cubic graph admits a nowhere-zero 4-flow, must some edge be deletable while the remaining graph still admits such a flow?",
    "history": "Hoffmann-Ostenhof’s question asks for just one removable edge. Looking at short circuits turns it into a local counting problem about three-edge-colorings.",
    "sources": {
      "LaTeX": "paper/removable.tex",
      "Lean": "lean"
    },
    "updates": [
      {
        "at": "2026-12-17T05:41:30.562Z",
        "text": "On a circuit of length five through twelve, suppose all exposed edges in a Kempe class lie among three positions. The draft shows that the largest gap between successive positions can cover at most half the circuit.",
        "file": "paper/reflection.tex"
      },
      {
        "at": "2026-12-17T05:09:20.067Z",
        "text": "The new test compares two adjacent layers of a cubic Cayley graph. For the specified cyclic or dihedral quotients, an arithmetic condition identifies edges that can be removed while preserving a nowhere-zero four-flow.",
        "result": {
          "status": "partial",
          "title": "Removable edges in cubic graphs",
          "summary": "The draft guarantees removable edges on circuits through length 13 and gives a separate sufficient test for certain cubic Cayley graphs. The general question remains open.",
          "verification": "The new test assumes a particular quotient and a coprimality condition. The earlier Lean checks concern finite inequalities for short circuits.",
          "at": "2026-12-17T05:09:20.067Z"
        },
        "file": "paper/strip.tex"
      },
      {
        "at": "2026-12-16T13:58:42.403Z",
        "file": "PARKED.md",
        "text": "At length 14 a balance certificate blocks the same inequality. The project is paused while the general question remains unresolved."
      },
      {
        "at": "2026-12-15T23:57:01.815Z",
        "file": "paper/removable.tex",
        "milestone": true,
        "majorMilestone": true,
        "headline": "Every short circuit supplies removable edges",
        "text": "The manuscript finds at least two removable edges on each even circuit and three on each odd circuit of length at most 13."
      },
      {
        "at": "2026-12-15T23:45:07.830Z",
        "file": "paper/parallel.tex",
        "text": "At length 14 the possible deletions can be studied together. The calculation records patterns of surviving choices instead of testing each pair in isolation."
      },
      {
        "at": "2026-12-15T23:24:56.326Z",
        "file": "paper/permutation.tex",
        "text": "Consider two chordless circuits joined by a matching. The parity argument uses this structure to constrain the ways a coloring can pass between the two circuits."
      },
      {
        "at": "2026-12-15T22:00:24.292Z",
        "file": "paper/cuts.tex",
        "text": "Split the graph along a cut with a circuit on each side. Marking the open ends records which local replacements could be joined back into the original graph."
      },
      {
        "at": "2026-12-15T20:54:15.652Z",
        "file": "paper/high_girth.tex",
        "text": "If all circuits are long, a short-cycle test has little to work with. The manuscript investigates how much extra leverage comes from requiring five edges to separate two cycles."
      },
      {
        "at": "2026-12-15T19:09:15.498Z",
        "file": "paper/short.tex",
        "text": "Switching two colors along a circuit can expose an edge that was hard to recognize in the original coloring."
      },
      {
        "at": "2026-12-15T18:32:30.797Z",
        "file": "paper/five_trees.tex",
        "text": "A tree neighborhood has no circuit of its own. Replacing it through five open ends lets the argument use connectivity outside the tree to study edges inside."
      },
      {
        "at": "2026-12-15T18:20:53.763Z",
        "file": "paper/cayley.tex",
        "text": "A change of matching can turn shared edges of two circuits into a useful configuration. This geometric argument gives a route that bypasses the numerical weight tables."
      },
      {
        "at": "2026-12-15T15:55:22.530Z",
        "file": "paper/facebound.tex",
        "text": "Two faces may have common edges in inconvenient positions. The face-count argument asks how much can still be deduced without assuming the shared edges are opposite."
      }
    ],
    "field": "Graph theory",
    "formula": "G − e",
    "goal": "At every vertex, the flow coming in must match the flow going out, and every remaining edge has to carry a nonzero value. The task is to prove that at least one edge can always be removed while preserving the possibility of such a flow.",
    "impact": "A proof would identify redundancy in a constrained network flow and could give graph theorists a way to reduce difficult instances to smaller ones. A counterexample would show how the flow can depend on every edge at once.",
    "pdf": "papers/removable.pdf",
    "result": {
      "status": "partial",
      "title": "Can a Cubic Graph Lose an Edge and Keep Its 4-Flow?",
      "summary": "The draft guarantees a removable edge on cycles of length up to 13 and gives a test for certain cubic Cayley graphs. The general conjecture remains open.",
      "verification": "The new test assumes a particular quotient and a coprimality condition. The earlier Lean checks concern finite inequalities for short circuits.",
      "paper": "Removable edges on short circuits in cubic graphs",
      "at": "2026-12-17T05:09:20.067Z",
      "issued": "2026"
    },
    "resources": [
      {
        "file": "lean/Reflection.lean"
      },
      {
        "file": "lean/ReflectionTable.lean"
      }
    ],
    "eli5": "Imagine a network of pipes where every junction has three pipes. Water must keep moving through every open pipe. Is there always one pipe you can remove and still find a way to make that work?",
    "animationAlt": "A paper cube network highlights one removable edge and a route around it."
  },
  {
    "slug": "efx",
    "title": "Can Four People Split Indivisible Goods Fairly?",
    "folder": "EFX",
    "question": "Can four people with additive preferences always allocate every indivisible good so that removing any one good from another person’s bundle eliminates envy?",
    "history": "The usual envy-free-up-to-one-good guarantee lets us choose which item to remove. EFX₀ requires every choice to work. The project starts with repeated goods and asks when an allocation survives adding more copies.",
    "sources": {
      "LaTeX": "four_agents.tex",
      "Lean": "Lifting.lean"
    },
    "updates": [
      {
        "at": "2026-12-28T19:43:29.836Z",
        "majorMilestone": true,
        "headline": "Can four people divide up to twelve goods fairly?",
        "text": "A computer-assisted proof draft covers four people with nonnegative additive values and up to twelve goods. Both checkers passed the final 96 cases. The proof awaits outside review and the unrestricted question remains open.",
        "file": "twelve-goods/README.md"
      },
      {
        "at": "2026-12-28T16:09:18.605Z",
        "headline": "Can one split work whichever bundle the fourth person takes?",
        "text": "With a pair of goods set aside, two examples show that no single split of the other nine or ten goods works for every choice. This rules out a proposed shortcut. A fair allocation may still exist if the pair can be split.",
        "file": "prescribed-choice/README.md"
      },
      {
        "at": "2026-12-28T14:08:54.614Z",
        "headline": "Can any two recipients leave one good unused?",
        "text": "Yes, under a condition on the third person. If a feasible pair exists and every complete split lets the omitted person reach their minimum after one deletion, any chosen pair can meet their minima and mutual EFX requirements with exactly one good left over. The four-person allocation remains open.",
        "file": "research/free_good.md"
      },
      {
        "at": "2026-12-28T09:21:03.331Z",
        "headline": "Adding three goods without breaking up old bundles",
        "text": "A matching proof works for any number of people starting with an EFX₀ allocation and nonnegative additive values. Everyone except one person must value each old good at least as much as each new one. The old bundles can change hands, but nobody loses value and the new allocation remains EFX₀.",
        "file": "research/third_matching.md"
      },
      {
        "at": "2026-12-28T08:51:02.526Z",
        "headline": "When fewer choices make a fair split easier to repair",
        "text": "In a twelve-good example, ten starting partitions each leave three choices for the fourth person. Keeping any two bundles fixed fails in all 39,576 assignments. From a different partition with just two choices, moving one good makes a fair split possible.",
        "file": "research/choice9/two_fixed.md"
      },
      {
        "at": "2026-12-28T07:25:11.908Z",
        "headline": "A necessary three-good offer in the twelve-good case",
        "text": "After breaking ties, any twelve-good counterexample would need a chooser who prefers an incomplete three-good offer to every complete offer. For that same chooser, no two-good offer could do better than the best complete one.",
        "file": "twelve-triple/README.md"
      },
      {
        "at": "2026-12-28T05:52:14.294Z",
        "headline": "An offer condition for any number of goods",
        "text": "For four additive valuations with positive values and no ties, the draft gives a sufficient condition for a fair split. One chooser must value their best complete offer at least as highly as every offer leaving nine or more goods outside it.",
        "file": "offer-bound/README.md"
      },
      {
        "at": "2026-12-28T03:22:07.930Z",
        "milestone": true,
        "headline": "A draft extends the fair split to eleven goods",
        "text": "The draft extends the argument to eleven goods with three additive valuations and one monotone valuation. All 19 computational checks passed. The written reductions still need review.",
        "file": "eleven-monotone/README.md"
      },
      {
        "at": "2026-12-28T02:21:45.893Z",
        "headline": "Up to ten goods with a more flexible fourth agent",
        "text": "The ten-good draft allows the fourth person to value combinations as long as extra goods never hurt. The first three still add up item values. All 11 computational checks passed, with the written argument still under review.",
        "file": "ten-monotone/README.md"
      },
      {
        "at": "2026-12-27T23:35:46.524Z",
        "headline": "Adding any number of lower-ranked goods",
        "text": "Three agents can add any number of goods without splitting old bundles or losing utility if each ranks the additions below or tied with every old good. For four agents the draft gives a sufficient test for up to three to take the additions.",
        "file": "research/three_lift.md"
      },
      {
        "at": "2026-12-27T23:01:35.062Z",
        "headline": "Adding two goods without making anyone worse off",
        "text": "Starting from an EFX allocation that tests every deletion, including zero-value goods, two new goods can be added if all but one agent rank both at or below every old good. The agents can disagree on which new good is better. The proof preserves each old bundle intact and guarantees each agent at least their previous utility. It works for any number of agents with nonnegative additive values.",
        "file": "research/pair_lift.md"
      },
      {
        "at": "2026-12-17T05:39:30.314Z",
        "milestone": true,
        "headline": "A computer-assisted argument for ten goods",
        "text": "The draft now reports that Python, Rust and native Lean accepted all 3,486,008 proof records. The argument covers four agents with arbitrary nonnegative additive values for at most ten goods, including goods worth zero.",
        "result": {
          "status": "partial",
          "title": "Fair division among four additive agents",
          "summary": "The draft gives a computer-assisted argument for up to ten arbitrary goods and a separate result for up to 20 goods of at most three types. Unrestricted existence remains open here.",
          "verification": "The project reports three successful replays. The Lean kernel checks implications conditional on the finite tests. The reduction from real valuations also needs a mathematical argument.",
          "at": "2026-12-17T05:39:30.314Z"
        },
        "file": "output/pdf/ten_goods.pdf"
      },
      {
        "at": "2026-12-17T05:22:37.728Z",
        "text": "A common exchange now handles two different priority positions. The Lean argument tracks a singleton, compensation taken from another bundle and a reserve of goods kept separate from the other parcels.",
        "file": "ten/lex/Choice.lean"
      },
      {
        "at": "2026-12-17T01:00:46.565Z",
        "text": "The Lean file formalizes three exchanges around an alternating cycle of four agents. These local steps work without a cap on the number of goods, although they do not settle the full allocation problem.",
        "file": "ten/lex/Alternating.lean"
      },
      {
        "at": "2026-12-17T00:45:45.289Z",
        "text": "A concrete example shows why a priority rule alone can stall. The Lean file checks a valuation profile where a fair allocation maximizes the ordered list of utilities while leaving a good unassigned. Complete fair allocations also exist for that profile.",
        "file": "ten/lex/Maximum.lean"
      },
      {
        "at": "2026-12-16T22:12:36.879Z",
        "text": "The new Lean file studies how to change the second participant in an exchange while keeping the first fixed. The argument places no limit on the number of goods, though it addresses only this step of the allocation problem.",
        "file": "ten/Cross.lean"
      },
      {
        "at": "2026-12-16T21:48:34.520Z",
        "text": "The draft sorts possible exchange cycles by bundle sizes and how many goods each participant needs. Direct exchanges handle 55 of 142 patterns, leaving 87 for certificate checks. The full verification is still pending.",
        "result": {
          "status": "partial",
          "title": "Fair division among four additive agents",
          "summary": "The draft covers up to 20 goods of at most three types. A separate argument for up to ten goods with unrestricted additive values awaits complete verification.",
          "verification": "Lean covers individual exchange steps. The ten-good argument requires checking the remaining 87 cases and the reduction to those cases.",
          "at": "2026-12-16T21:48:34.520Z"
        },
        "file": "ten/ten_goods.tex"
      },
      {
        "at": "2026-12-16T20:59:54.061Z",
        "text": "To handle fewer than ten goods, the formal argument fills unused slots with items worth zero to everyone. It then removes those slots and checks that the remaining allocation still satisfies the fairness inequalities.",
        "file": "ten/Restrict.lean"
      },
      {
        "at": "2026-12-16T20:45:36.297Z",
        "text": "The formalization combines four separate orderings of goods with a matching of the leftover items. A single permutation now relates those local choices to the original allocation, so the same good cannot acquire two different identities.",
        "file": "ten/Assemble.lean"
      },
      {
        "at": "2026-12-16T20:03:50.831Z",
        "text": "An exchange plan can refer to the same unallocated parcel more than once. The new Lean argument checks how unused goods can replace those repeated references so that the final assignment gives each physical good to at most one person.",
        "file": "ten/Exchange.lean"
      },
      {
        "at": "2026-12-16T19:45:02.147Z",
        "text": "The Lean work now tracks the assignments themselves. A successful step must preserve fairness and either allocate all the goods or improve the assignment in the chosen priority order. This gives a way to study termination independently of how the search finds a step.",
        "file": "ten/Progress.lean"
      },
      {
        "at": "2026-12-16T19:21:17.686Z",
        "text": "A separate Lean certificate groups the existing bundles into four tokens and keeps the four extra goods distinct. This lets the checker test the allocation step on eight objects under explicit ordering assumptions.",
        "file": "ten/Bottom.lean"
      },
      {
        "at": "2026-12-16T17:58:07.917Z",
        "text": "A working draft targets all instances with at most ten goods, allowing each good to have its own values. The finite verification is still in progress. The result for three types of goods uses a separate argument.",
        "file": "ten/ten_goods.tex"
      },
      {
        "at": "2026-12-16T17:42:51.984Z",
        "text": "A Lean replay checks the integer comparisons and logical steps in the ten-good certificates. The argument connecting the initial clauses to fair allocations still needs a separate mathematical justification.",
        "file": "ten/Replay.lean"
      },
      {
        "at": "2026-12-16T17:11:43.404Z",
        "text": "For ten goods, the exchange argument starts from a partial allocation that favors the agents in a fixed order. It asks how the remaining goods could improve someone’s share while preserving every envy comparison.",
        "file": "ten/terminal.md"
      },
      {
        "at": "2026-12-16T14:33:24.715Z",
        "file": "README.md",
        "text": "Adding copies extends the argument under a lower bound on how much each agent values frequently repeated goods. Arbitrary valuations still pose a problem."
      },
      {
        "at": "2026-12-16T14:32:26.879Z",
        "file": "four_agents.tex",
        "milestone": true,
        "headline": "Three types covered through 20 goods",
        "text": "The draft gives allocations for every instance with at most three types and up to 20 goods. Two checkers agree on more than six million leaves of the case analysis."
      },
      {
        "at": "2026-12-16T14:25:37.399Z",
        "file": "allocate_types.py",
        "text": "When several goods are identical, the search can store how many each person receives. A small table of counts can describe an allocation with thousands of physical items."
      },
      {
        "at": "2026-12-16T14:24:31.341Z",
        "file": "baseline.py",
        "text": "Exact rational comparisons keep ties and zero valuations in the search."
      },
      {
        "at": "2026-12-16T14:21:58.214Z",
        "file": "extension_dual.py",
        "text": "The alternative check combines inequalities with nonnegative weights. This provides a second way to see why the proposed allocation works across a whole region of valuations."
      },
      {
        "at": "2026-12-16T14:21:21.950Z",
        "file": "extension.py",
        "text": "Try to strip off equal batches of identical goods until only a small instance remains. The residual cases need their own certificates before the batches can be restored."
      },
      {
        "at": "2026-12-16T14:16:50.078Z",
        "file": "sweep.py",
        "text": "The sweep checks one total number of goods at a time. Keeping those runs separate lets a failed case be traced to a particular size and pattern of multiplicities."
      },
      {
        "at": "2026-12-16T14:14:07.982Z",
        "file": "replay_atashbar.py",
        "text": "Replay Atashbar’s case with multiplicities four, three and three. It gives a concrete test of how the decision tree handles several copies of each item."
      },
      {
        "at": "2026-12-16T14:13:11.279Z",
        "file": "ten_oracle_test.py",
        "text": "For saved examples, compare the faster search against a direct enumeration of assignments. Disagreement would expose a shortcut that overlooked a possible division."
      },
      {
        "at": "2026-12-16T14:12:33.222Z",
        "file": "ten_search.py",
        "text": "Ten individually valued goods no longer fit the three-type reduction. The separate search tracks which comparisons between top choices restrict the possible allocations."
      }
    ],
    "field": "Fair division",
    "formula": "EFX₀",
    "goal": "A solution must assign every item. For each ordered pair of people, the first must value their own share at least as much as the second person’s share after any single item is removed. Everyone makes that comparison using their own values.",
    "impact": "A proof would establish a strong fairness guarantee for four people with different preferences, even when objects cannot be split. A counterexample would tell researchers exactly where that guarantee can no longer be promised.",
    "pdf": "papers/efx.pdf",
    "resources": [
      {
        "file": "output/pdf/ten_goods.pdf",
        "pdf": "papers/efx-a93c7b71435f.pdf"
      },
      {
        "file": "ten/Assemble.lean"
      },
      {
        "file": "ten/Bijection.lean"
      },
      {
        "file": "ten/Bits.lean"
      },
      {
        "file": "ten/Bottom.lean"
      },
      {
        "file": "ten/BottomReplay.lean"
      },
      {
        "file": "ten/Census.lean"
      },
      {
        "file": "ten/Cross.lean"
      },
      {
        "file": "ten/Document.lean"
      },
      {
        "file": "ten/Dyadic.lean"
      },
      {
        "file": "ten/Exchange.lean"
      },
      {
        "file": "ten/First.lean"
      },
      {
        "file": "ten/Fixed.lean"
      },
      {
        "file": "ten/Four.lean"
      },
      {
        "file": "ten/Geometry.lean"
      },
      {
        "file": "ten/Interpretation.lean"
      },
      {
        "file": "ten/Kernel.lean"
      },
      {
        "file": "ten/Layout.lean"
      },
      {
        "file": "ten/Masks.lean"
      },
      {
        "file": "ten/Match.lean"
      },
      {
        "file": "ten/Packing.lean"
      },
      {
        "file": "ten/Pattern.lean"
      },
      {
        "file": "ten/Perturb.lean"
      },
      {
        "file": "ten/Prices.lean"
      },
      {
        "file": "ten/Progress.lean"
      },
      {
        "file": "ten/Realize.lean"
      },
      {
        "file": "ten/Replay.lean"
      },
      {
        "file": "ten/Rescore.lean"
      },
      {
        "file": "ten/Restrict.lean"
      },
      {
        "file": "ten/Semantics.lean"
      },
      {
        "file": "ten/Seven.lean"
      },
      {
        "file": "ten/Solution.lean"
      },
      {
        "file": "ten/Source.lean"
      },
      {
        "file": "ten/Top.lean"
      },
      {
        "file": "ten/Transport.lean"
      },
      {
        "file": "ten/Vectors.lean"
      },
      {
        "file": "ten/Wider.lean"
      },
      {
        "file": "ten/lex/Alternating.lean"
      },
      {
        "file": "ten/lex/Choice.lean"
      },
      {
        "file": "ten/lex/Maximum.lean"
      }
    ],
    "result": {
      "status": "partial",
      "title": "Can Four People Split Indivisible Goods Fairly?",
      "summary": "The project reports complete allocations for four additive agents with up to ten arbitrary goods and separate results for up to 20 goods of at most three types. The unrestricted question is open.",
      "verification": "The project reports three successful replays. The Lean kernel checks implications conditional on the finite tests. The reduction from real valuations also needs a mathematical argument.",
      "paper": "Complete EFX for four additive agents with at most three types of goods",
      "at": "2026-12-17T05:39:30.314Z",
      "issued": "2026"
    },
    "eli5": "Four friends have to share toys without breaking them. Each friend likes different toys. Can you make four piles so that anyone who wants someone else’s pile would stop wanting it if you took away any one toy from that pile?",
    "animationAlt": "Four folded paper trays hold tokens while one token moves between them."
  },
  {
    "slug": "ramsey",
    "title": "Ramsey R(5,5): Five Friends or Five Strangers",
    "folder": "Ramsey Number R(5,5)",
    "question": "What is the smallest group size that guarantees five mutual acquaintances or five mutual strangers?",
    "history": "A coloring on 42 vertices avoids both outcomes. Angeltveit and McKay give an upper bound of 46. The next test is whether a coloring on 43 vertices can also avoid them.",
    "sources": {
      "LaTeX": "note.tex",
      "Lean": "Reduction.lean"
    },
    "updates": [
      {
        "at": "2026-12-17T05:35:31.354Z",
        "text": "The revised draft now covers the equal-degree case as well. If each endpoint of a red edge has red degree 21 and the edge lies in three red triangles, the six common blue neighbors span at most six red edges in a coloring avoiding monochromatic five-cliques.",
        "result": {
          "status": "active",
          "title": "Ramsey number R(5,5)",
          "summary": "The draft gives restrictions for both possible endpoint degree pairs of an edge in exactly three triangles of its color on 45 vertices.",
          "verification": "The tests assume there is no monochromatic five-clique. Surviving neighborhood types do not establish a full coloring.",
          "at": "2026-12-17T05:35:31.354Z"
        },
        "file": "glue45/cross3.tex"
      },
      {
        "at": "2026-12-17T05:27:20.809Z",
        "text": "In the regular case, the draft adds up the triangle shortfalls at each vertex. If each total is at most one, every edge must lie in exactly ten triangles of its color.",
        "result": {
          "status": "active",
          "title": "Ramsey number R(5,5)",
          "summary": "For 45 vertices with 22 neighbors of each color, the draft forces ten triangles per edge if the total shortfall at each vertex is at most one. The exact Ramsey number remains open here.",
          "verification": "The argument concerns regular colorings avoiding monochromatic five-cliques. It does not settle whether a coloring with constant triangle counts exists.",
          "at": "2026-12-17T05:27:20.809Z"
        },
        "file": "glue45/cycles.tex"
      },
      {
        "at": "2026-12-17T05:20:01.832Z",
        "milestone": true,
        "headline": "A gap in the triangle counts",
        "text": "The revised draft gives an argument for the gap in regular colorings on 45 vertices. If neither color has a five-clique and every edge lies in at least nine triangles of its color, then one edge with exactly nine forces at least 18 such edges.",
        "result": {
          "status": "active",
          "title": "Ramsey number R(5,5)",
          "summary": "With 22 neighbors of each color at every vertex, the draft finds that either every edge lies in ten triangles of its own color or the total shortfall below ten is at least 18. Both possibilities remain open here.",
          "verification": "The argument assumes a regular coloring with no monochromatic five-clique. Lean covers arithmetic implications with geometric hypotheses supplied separately.",
          "at": "2026-12-17T05:20:01.832Z"
        },
        "file": "glue45/deficit.tex"
      },
      {
        "at": "2026-12-17T01:22:41.861Z",
        "text": "In a regular coloring on 45 vertices, count how far each edge falls short of ten triangles of its own color. The draft is testing whether the total must be zero or at least 18 when neither color contains a five-clique.",
        "file": "glue45/deficit.tex"
      },
      {
        "at": "2026-12-17T00:37:12.460Z",
        "text": "In the conference case, the search starts with the ten common neighbors that match the color of an edge. The graph they form records how triangles extend to four-cliques. The draft describes a finite test, with the final table still awaiting verification.",
        "file": "glue45/states.tex"
      },
      {
        "at": "2026-12-17T00:18:11.007Z",
        "text": "For a red edge in exactly three red triangles, the draft examines the common blue neighbors of its endpoints. It reports that the case with red degrees 20 and 21 has been checked. The case with both degrees equal to 21 remains under verification.",
        "file": "glue45/cross3.tex"
      },
      {
        "at": "2026-12-16T22:15:37.782Z",
        "text": "The Lean file isolates the arithmetic behind a test for excluding candidate rows in the minimum-codegree-ten case. It checks when an integer inequality separates a candidate from the allowed rows. The classification on 21 vertices is still in progress.",
        "file": "glue45/ten/Demand.lean"
      },
      {
        "at": "2026-12-16T20:47:05.742Z",
        "text": "Consider two disjoint 17-vertex blocks, each avoiding a four-clique of either color. If adjoining the same outside vertices to either block creates no blue four, two red triangles among those outside vertices cannot share an edge in a coloring with no monochromatic five.",
        "result": {
          "status": "active",
          "title": "Ramsey number R(5,5)",
          "summary": "The draft requires some edge in at most 17 monochromatic fours in any 45-vertex coloring avoiding a monochromatic five. It also excludes a pair of red triangles sharing an edge under additional Paley block conditions. The exact Ramsey number remains open here.",
          "verification": "The Paley argument assumes two disjoint blocks and restrictions on their extensions. Lean checks the search tree logic separately from the enumeration.",
          "at": "2026-12-16T20:47:05.742Z"
        },
        "file": "glue45/paleycase.tex"
      },
      {
        "at": "2026-12-16T19:33:19.670Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "The 17-clique bound extends beyond regular colorings",
        "text": "The draft strengthens the earlier threshold of 18. In any coloring on 45 vertices that avoids a monochromatic five, some edge belongs to at most 17 monochromatic four-cliques. The argument no longer requires every vertex to have 22 red neighbors.",
        "file": "glue45/seventeen.tex"
      },
      {
        "at": "2026-12-16T18:51:08.310Z",
        "text": "The new draft drops the conference assumption. It finds that any coloring on 45 vertices avoiding a monochromatic five must have an edge in at most 18 monochromatic fours. If every vertex has 22 red neighbors, the threshold falls to 17.",
        "file": "glue45/ceiling.tex"
      },
      {
        "at": "2026-12-16T18:11:26.649Z",
        "milestone": true,
        "headline": "Triangle extensions narrow the 45-vertex conference case",
        "text": "In the conference case, every edge belongs to ten triangles of its own color. The draft finds that each such triangle must extend to a four-vertex clique of that color in two, three or four ways. This leaves the existence of a qualifying coloring undecided.",
        "file": "glue45/regular/README.md"
      },
      {
        "at": "2026-12-16T16:59:53.209Z",
        "milestone": true,
        "headline": "Two neighborhoods must share at least nine vertices",
        "text": "The draft considers two vertices joined by a red edge, each with 24 blue neighbors. To avoid a monochromatic five, at least nine of those neighbors must coincide. Reversing the colors gives the same restriction.",
        "file": "glue45/README.md"
      },
      {
        "at": "2026-12-16T14:33:05.364Z",
        "file": "note.tex",
        "milestone": true,
        "headline": "Two defects are unavoidable under near-cyclic symmetry",
        "text": "If at least 17 of the 21 distances each have a fixed color, every coloring has at least two defects. The other 172 pairs can vary independently. Less symmetric colorings remain possible."
      },
      {
        "at": "2026-12-16T14:33:04.290Z",
        "file": "upper/upper.tex",
        "text": "Fix a pair of vertices and count their common neighbors in the color of their connecting edge. The published census limits which neighborhoods can occur together."
      },
      {
        "at": "2026-12-16T14:32:42.041Z",
        "file": "structure/structure.tex",
        "text": "Put the vertices on a circle and group pairs by distance. Letting whole distance classes vary makes it possible to test departures from a symmetric coloring."
      },
      {
        "at": "2026-12-16T14:31:47.760Z",
        "file": "lower/tabu.tex",
        "text": "Eight unrestricted searches each try 250,000 edge flips. Counting violated constraints after each flip lets the search move through nearly valid colorings."
      },
      {
        "at": "2026-12-16T14:31:46.789Z",
        "file": "lower/lower.tex",
        "text": "Count every monochromatic five-set as a defect. A coloring with zero defects would raise the lower bound."
      },
      {
        "at": "2026-12-16T14:30:53.649Z",
        "file": "structure/README.md",
        "text": "Begin with a published partial coloring and relax its fixed distance classes. This asks how much of the initial pattern can be discarded while retaining a tractable search."
      },
      {
        "at": "2026-12-16T14:29:26.378Z",
        "file": "upper/check-join.js",
        "text": "Two neighborhood descriptions may describe the same graph with different labels. The independent check tries the symmetries of one side before comparing degree budgets."
      },
      {
        "at": "2026-12-16T14:27:08.129Z",
        "file": "audit.py",
        "text": "A separate reader parses the logical clauses from the exported files. It checks the encoded problem independently of the program that generated the search."
      },
      {
        "at": "2026-12-16T14:26:23.504Z",
        "file": "lower/README.md",
        "text": "Four cyclic distances can be left completely free. Within this restricted family, an example attaining two defects shows that the lower bound cannot be tightened."
      },
      {
        "at": "2026-12-16T14:20:36.788Z",
        "file": "structure/challenge.js",
        "text": "Feed deliberately altered certificates to the verifier. A damaged branch should be rejected before the result of the finite search is trusted."
      }
    ],
    "field": "Combinatorics",
    "formula": "R(5,5)",
    "goal": "To establish an exact value N, we need a coloring on N − 1 vertices with no monochromatic five-set and a proof that every coloring on N vertices contains one. The two sides of the argument meet at consecutive orders.",
    "impact": "Settling this value would give an exact benchmark for a basic question about how much disorder networks can sustain. A new argument could also improve how researchers combine structural bounds with certified searches.",
    "pdf": "papers/ramsey.pdf",
    "resources": [
      {
        "file": "glue45/Gluing.lean"
      },
      {
        "file": "glue45/high/Prices.lean"
      },
      {
        "file": "glue45/high/Triangle.lean"
      },
      {
        "file": "glue45/output/pdf/ceiling.pdf",
        "pdf": "papers/ramsey-f75eef9f7a6a.pdf"
      },
      {
        "file": "glue45/output/pdf/conference.pdf",
        "pdf": "papers/ramsey-6c20cd342507.pdf"
      },
      {
        "file": "glue45/output/pdf/cross3.pdf",
        "pdf": "papers/ramsey-a621f138e461.pdf"
      },
      {
        "file": "glue45/output/pdf/cycles.pdf",
        "pdf": "papers/ramsey-9c0fb9f02260.pdf"
      },
      {
        "file": "glue45/output/pdf/deficit.pdf",
        "pdf": "papers/ramsey-2da4e04e40c7.pdf"
      },
      {
        "file": "glue45/output/pdf/incidence.pdf",
        "pdf": "papers/ramsey-9d0a56b949dc.pdf"
      },
      {
        "file": "glue45/output/pdf/overlap.pdf",
        "pdf": "papers/ramsey-9913a4d4054f.pdf"
      },
      {
        "file": "glue45/output/pdf/paleycase.pdf",
        "pdf": "papers/ramsey-091ee734da41.pdf"
      },
      {
        "file": "glue45/output/pdf/seventeen.pdf",
        "pdf": "papers/ramsey-a0d9c458413e.pdf"
      },
      {
        "file": "glue45/output/pdf/states.pdf",
        "pdf": "papers/ramsey-ed948c48ba15.pdf"
      },
      {
        "file": "glue45/output/pdf/ten.pdf",
        "pdf": "papers/ramsey-da2862dbfd94.pdf"
      },
      {
        "file": "glue45/paley/Rectangle.lean"
      },
      {
        "file": "glue45/regular/Moments.lean"
      },
      {
        "file": "glue45/ten/Demand.lean"
      },
      {
        "file": "glue45/ten/Pivot.lean"
      },
      {
        "file": "glue45/ten/Support.lean"
      }
    ],
    "result": {
      "status": "active",
      "title": "Ramsey R(5,5): Five Friends or Five Strangers",
      "summary": "The exact threshold remains unresolved here. The project narrows the possible structure of some candidate colorings on 45 vertices.",
      "verification": "The tests assume there is no monochromatic five-clique. Surviving neighborhood types do not establish a full coloring.",
      "paper": "Cyclic lengths, vertex replacement and minimum codegrees for R(5,5)",
      "at": "2026-12-17T05:35:31.354Z",
      "issued": "2026"
    },
    "eli5": "At a party, every pair of people either knows each other or doesn’t. How many people do you need before you can guarantee five who all know each other, or five who are all strangers to one another?",
    "animationAlt": "Five pins lift out of a paper social network and reveal their matching connections."
  },
  {
    "slug": "packing",
    "title": "Packing a Fourth Edge Color in Subcubic Graphs",
    "folder": "Gastineau–Togni’s",
    "question": "In a connected simple graph with at most three edges at each vertex, when can a fourth color make a proper edge coloring while keeping its edges far apart?",
    "history": "Gastineau and Togni asked for a fourth class whose edges are at distance at least four in the line graph. The project also asks for the smallest possible number of fourth-color edges.",
    "sources": {
      "LaTeX": "paper/main.tex",
      "Lean": "formal/Network.lean"
    },
    "updates": [
      {
        "at": "2026-12-17T05:30:50.915Z",
        "text": "A companion paper studies how many edges must be deleted to make a graph three-edge-colorable. For connected simple bridgeless cubic graphs, it bounds nine times that minimum by the number of vertices plus eight.",
        "file": "output/pdf/resistance.pdf"
      },
      {
        "at": "2026-12-17T05:02:28.281Z",
        "text": "To join colorings across a cut, the Lean argument tracks positions where the two sides disagree. A color swap can fix one mismatch at the cost of another match. Counting how often each match can be charged bounds the total cost.",
        "file": "interop/AllCuts.lean"
      },
      {
        "at": "2026-12-17T00:48:33.117Z",
        "text": "For connected graphs of maximum degree three that have a bridge or a vertex of smaller degree, the revised argument counts certain five-vertex pieces separately. That gives a tighter estimate on how many edges need a fourth color.",
        "file": "paper/fourrank.tex"
      },
      {
        "at": "2026-12-16T14:12:53.798Z",
        "file": "dist/PackingProof.lean",
        "text": "The standalone Lean file collects the main argument and both exceptional cases. The computational census is separate."
      },
      {
        "at": "2026-12-16T00:04:23.778Z",
        "file": "paper/main.tex",
        "milestone": true,
        "headline": "Two exceptions to the minimum-size packing",
        "text": "The draft reports that this minimum is attainable with the required spacing in connected simple subcubic graphs except for the Petersen and Tietze graphs."
      },
      {
        "at": "2026-12-15T23:39:07.629Z",
        "file": "paper/boundary.tex",
        "text": "Prescribing colors on the boundary limits the switches available inside. The draft studies the case where deleting the boundary edges leaves the minimum deletion count unchanged."
      },
      {
        "at": "2026-12-15T23:11:09.839Z",
        "file": "log/research.md",
        "text": "Minimizing the fourth class means comparing it with the fewest deletions that permit a proper three-edge-coloring."
      },
      {
        "at": "2026-12-15T22:46:18.297Z",
        "file": "paper/bridgecount.tex",
        "text": "A graph with a bridge splits into two smaller sides. The order-24 census counts which graphs the side certificates cover after the pieces are joined."
      },
      {
        "at": "2026-12-15T22:20:37.119Z",
        "file": "paper/root.tex",
        "text": "Pick one vertex with a missing incidence and try to protect an extra layer around it. This tests how much control the construction has over the location of special edges."
      },
      {
        "at": "2026-12-15T22:09:53.724Z",
        "file": "formal/Network.lean",
        "text": "The formalization tracks the distance condition in the original graph, before any edges are removed."
      },
      {
        "at": "2026-12-15T18:32:01.815Z",
        "file": "paper/sharpness.tex",
        "text": "Can the fourth color be spaced even farther apart? The sharpness argument looks for arbitrarily large graphs where a stronger distance requirement breaks down."
      },
      {
        "at": "2026-12-15T18:17:35.509Z",
        "file": "paper/algorithm.tex",
        "text": "Given a minimum partial coloring, the construction describes how to turn it into a spaced packing. Finding that minimum starting point is a separate optimization problem."
      },
      {
        "at": "2026-12-15T18:17:34.893Z",
        "file": "paper/selection.tex",
        "text": "Choose one edge on each troublesome cycle. A choice can block candidates on other cycles, so the proof tracks those conflicts before making the selections."
      },
      {
        "at": "2026-12-15T18:17:34.343Z",
        "file": "paper/switching.tex",
        "text": "Attach leaves where degrees are missing. Switching colors along an alternating cycle in the enlarged graph gives a way to move conflicts without rebuilding the coloring."
      }
    ],
    "field": "Graph theory",
    "formula": "d ≥ 4",
    "goal": "A solution has to produce a proper coloring in which any two fourth-color edges are at least four steps apart in the line graph. Each step moves between edges sharing a vertex. Distances are measured before any edges change color.",
    "impact": "A proof would connect the minimum number of edges obstructing a three-coloring to how far apart those obstructions can be placed. This could lead to sharper ways to measure how far a network is from being three-edge-colorable.",
    "pdf": "papers/packing.pdf",
    "result": {
      "status": "proposed",
      "title": "Packing a Fourth Edge Color in Subcubic Graphs",
      "summary": "The manuscript proposes a way to keep fourth-color edges at least four steps apart while using as few as possible. It identifies the Petersen and Tietze graphs as exceptions in the stated setting.",
      "verification": "The Lean development covers the main theorem and the two exceptions. The computational census is separate.",
      "paper": "A minimum fourth color class in packing edge-colorings of subcubic graphs",
      "at": "2026-12-16T00:04:23.778Z",
      "issued": "2026"
    },
    "resources": [
      {
        "file": "interop/AllCuts.lean"
      },
      {
        "file": "output/pdf/resistance.pdf",
        "pdf": "papers/packing-190debee59d8.pdf"
      }
    ],
    "hexagon": [
      {
        "id": "2612.04360v1",
        "title": "A minimum fourth color class in packing edge-colorings of subcubic graphs",
        "publishedAt": "2026-12-19T15:08:17.931Z"
      }
    ],
    "eli5": "Imagine coloring the roads on a map where at most three roads meet at each corner. If you need one special color as a spare, can you keep roads using it well away from each other?",
    "animationAlt": "A paper graph highlights two well-separated special edges in turn."
  },
  {
    "slug": "turan",
    "title": "Turán’s Tetrahedron Problem: Packing Triples",
    "folder": "Turán’s Tetrahedron Conjecture",
    "question": "What fraction of all triples can a large set contain if no four points carry all four of their possible triples?",
    "history": "Turán’s construction keeps a limiting fraction of 5/9. The conjecture says no construction can do better. The project compares small weighted constructions with bounds that apply to all triple systems.",
    "sources": {
      "LaTeX": "note.tex",
      "Lean": "lean"
    },
    "updates": [
      {
        "at": "2026-12-17T05:29:45.009Z",
        "text": "Ranking marked pairs by their contribution removes the three extra tests in the preceding argument. The draft still requires the class masses to be ordered and bounded, and excludes two types of mixed triples.",
        "result": {
          "status": "partial",
          "title": "Turán’s tetrahedron conjecture",
          "summary": "The draft reaches five ninths under two forbidden triple types and the stated class mass restrictions. It reports a general upper bound of 0.557196563282232.",
          "verification": "The new ordering argument removes auxiliary conditions on links and internal edges. The unrestricted upper bound relies on a separate certificate.",
          "at": "2026-12-17T05:29:45.009Z"
        },
        "file": "extension/notes/ranks.tex"
      },
      {
        "at": "2026-12-17T01:22:54.663Z",
        "text": "The draft allows internal triples in all three classes while excluding two types of mixed triples. Under the stated mass restrictions, any of three further conditions on links or internal edges recovers the bound of five ninths.",
        "result": {
          "status": "partial",
          "title": "Turán’s tetrahedron conjecture",
          "summary": "The general upper bound in the draft is 0.557196563282232. The draft reaches five ninths for additional three-class families allowing internal triples in every class.",
          "verification": "The restricted argument assumes two forbidden triple types, ordered class masses and one of three extra conditions. The general bound uses a separate certificate.",
          "at": "2026-12-17T01:22:54.663Z"
        },
        "file": "extension/notes/allmono.tex"
      },
      {
        "at": "2026-12-17T00:30:15.998Z",
        "text": "For a template already known to satisfy the five-ninths bound, the draft narrows the equality question. A smallest exception to the layered description would have to curve strictly downward in every nonzero direction that preserves total mass.",
        "file": "extension/notes/strict.tex"
      },
      {
        "at": "2026-12-16T22:41:48.183Z",
        "text": "For a restricted three-class construction, the draft allows unequal class sizes and subtracts a penalty proportional to the squared differences between their masses. Reaching five ninths then requires equal masses and the full cyclic construction.",
        "result": {
          "status": "partial",
          "title": "Turán’s tetrahedron conjecture",
          "summary": "The draft reports a general upper bound of 0.557196563282232. In a restricted three-class family it quantifies how unequal class sizes lower the density below five ninths.",
          "verification": "The new estimate assumes three forbidden triple types and restrictions on the class masses. The general bound relies on a separate computer-assisted certificate.",
          "at": "2026-12-16T22:41:48.183Z"
        },
        "file": "extension/notes/oneback.tex"
      },
      {
        "at": "2026-12-16T22:11:24.676Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "A tighter upper bound for tetrahedron density",
        "text": "The new certificate lowers the reported upper bound from 0.557302552175469 to 0.557196563282232. The argument uses second derivatives along directions obtained by averaging over groups of vertices. The conjectured five ninths remains below this bound.",
        "result": {
          "status": "partial",
          "title": "Turán’s tetrahedron conjecture",
          "summary": "The draft gives a computer-assisted upper bound of 0.557196563282232 and obtains five ninths for templates on at most seven colors. The unrestricted conjecture remains open here.",
          "verification": "The general bound relies on rational certificate data and the second variation argument. The seven-color result has a separate restriction on the size of the template.",
          "at": "2026-12-16T22:11:24.676Z"
        },
        "file": "continuation.tex"
      },
      {
        "at": "2026-12-16T21:34:55.329Z",
        "text": "Marked cliques may now overlap. The draft still obtains the five-ninths bound when the largest clique has the same relative mass in each of the three classes and marked pairs obey the stated rules for completing triples.",
        "result": {
          "status": "partial",
          "title": "Turán’s tetrahedron conjecture",
          "summary": "The draft reports a general upper bound below 0.557302552175469. For three balanced classes with the prescribed pair rules, it reaches five ninths even with overlapping marked cliques of equal maximum mass across classes.",
          "verification": "The restricted proof requires a common maximum clique mass. Lean covers selected inequalities. The general upper bound depends on a separate finite certificate.",
          "at": "2026-12-16T21:34:55.329Z"
        },
        "file": "extension/notes/reserve.tex"
      },
      {
        "at": "2026-12-16T21:19:00.247Z",
        "milestone": true,
        "headline": "The block sizes can vary freely",
        "text": "Within three balanced classes, the draft now allows any number of disjoint marked blocks of any size. The density still cannot exceed five ninths under the two rules governing how pairs connect to neighboring classes.",
        "result": {
          "status": "partial",
          "title": "Turán’s tetrahedron conjecture",
          "summary": "The draft reports an upper bound below 0.557302552175469. It reaches the conjectured five ninths for balanced templates with disjoint marked blocks of arbitrary sizes under two incidence rules.",
          "verification": "The block argument retains both incidence assumptions. Lean covers selected algebraic steps and conditional bounds. The general upper bound depends on a separate finite certificate.",
          "at": "2026-12-16T21:19:00.247Z"
        },
        "file": "extension/notes/unlimited.tex"
      },
      {
        "at": "2026-12-16T20:36:03.995Z",
        "text": "At equality, the draft decomposes a balanced distribution over many layers into a mixture of three-point cyclic distributions. Under the stated degree assumptions, each component keeps the same degree at every color in the support.",
        "file": "extension/notes/localize.tex"
      },
      {
        "at": "2026-12-16T20:17:44.594Z",
        "text": "How much density does a layered construction lose when a new color has a sparse set of connections? If an independent set in its link has mass above five ninths, the draft bounds the shortfall from five ninths by at least a constant times the square of the excess.",
        "file": "extension/notes/layerapex.tex"
      },
      {
        "at": "2026-12-16T19:38:15.860Z",
        "text": "The new argument lets each class of a layered construction contain internal edges. It compares the contribution of those edges with the cost of omitted pairs, using a rule that marks at most one of three sampled vertices.",
        "file": "extension/notes/cover.tex"
      },
      {
        "at": "2026-12-16T19:04:03.436Z",
        "text": "The draft allows triples inside each of three cyclically ordered classes. If no class carries more than two thirds of the mass and no triple pairs two members of a class with one from its predecessor, the density is at most five ninths. Equality forces the balanced cyclic construction.",
        "file": "extension/notes/palette.tex"
      },
      {
        "at": "2026-12-16T18:35:25.100Z",
        "text": "The draft reaches five ninths for a family defined by arrows between pairs. Each accepted triple must have no isolated vertex and no vertex pointing to both others. Whether every tetrahedron-free system can be described this way remains a separate question.",
        "file": "extension/notes/oriented.tex"
      },
      {
        "at": "2026-12-16T18:05:53.699Z",
        "text": "The new counting argument selects directed paths of two steps so that every directed four-cycle contains at least one selected path. Weighting a path by the product of its three vertex weights turns this covering problem into a quantitative bound.",
        "file": "extension/notes/cycles.tex"
      },
      {
        "at": "2026-12-16T17:46:50.819Z",
        "text": "Under the draft’s split-extension assumptions, equality forces a sequence of balanced layers. Each layer assigns equal mass to the three classes, and the cyclic orientation alternates between successive layers. The argument covers this restricted family.",
        "file": "extension/notes/rigidity.tex"
      },
      {
        "at": "2026-12-16T17:17:03.392Z",
        "text": "Start with a cyclic construction whose three classes carry equal weight. The new argument bounds the contribution of a single additional color against that reference distribution, even when the template has more than six colors.",
        "file": "extension/notes/balanced.tex"
      },
      {
        "at": "2026-12-16T14:36:33.038Z",
        "file": "README.md",
        "text": "For weighted templates with at most six colors, the draft reaches exactly 5/9. The equality cases include a six-color family alongside cyclic refinements."
      },
      {
        "at": "2026-12-16T14:34:22.427Z",
        "file": "replay.tex",
        "text": "The replay separates the short calculation needed for the main bound from the longer discovery process. This lets a reader test the certificate without retraining the search."
      },
      {
        "at": "2026-12-16T14:34:22.237Z",
        "file": "curvature.tex",
        "text": "At a maximum, a small feasible change of weights cannot curve upward in a stationary direction. The draft converts that second-derivative observation into extra inequalities."
      },
      {
        "at": "2026-12-16T14:34:22.022Z",
        "file": "note.tex",
        "milestone": true,
        "headline": "A smaller upper bound for unrestricted systems",
        "text": "The draft reports an upper bound below 0.557302552175469. That still leaves about 0.001747 between the bound and Turán’s construction."
      },
      {
        "at": "2026-12-16T14:28:07.073Z",
        "file": "lean/formalization.tex",
        "text": "The Lean files prove a conditional certificate theorem. Its hypotheses identify the finite data that still need to be checked outside that theorem."
      },
      {
        "at": "2026-12-16T14:25:33.629Z",
        "file": "search.py",
        "text": "Floating-point optimization suggests which inequalities might improve the bound. The promising coefficients then have to survive a separate exact check."
      },
      {
        "at": "2026-12-16T14:25:33.629Z",
        "file": "october.py",
        "text": "Revisit the earlier bound before comparing it with the new fraction. Using exact arithmetic keeps a small improvement from disappearing in rounded decimal output."
      },
      {
        "at": "2026-12-16T14:21:19.077Z",
        "file": "refine.py",
        "text": "Add candidate constraints a few at a time. This lets the search concentrate on the six-root curvature tests that actually affect the current solution."
      },
      {
        "at": "2026-12-16T14:19:02.568Z",
        "file": "lean/Reduction.lean",
        "text": "The formal reduction isolates a finite calculation so that the analytic steps can be checked separately."
      },
      {
        "at": "2026-12-16T14:13:45.750Z",
        "file": "baseline.py",
        "text": "Rebuild the classical construction first. An independent check tries all 5,040 orderings of seven positions, providing a reference calculation for the later search."
      }
    ],
    "field": "Extremal combinatorics",
    "formula": "π(K₄³) = 5/9?",
    "goal": "A proof would show that for any fixed margin above 5/9, every sufficiently large collection of triples denser than that threshold contains all four faces of a tetrahedron. Small finite examples can exceed the limiting density.",
    "impact": "A solution would settle a basic difference between ordinary graphs and networks whose links join three objects at once. It would give a benchmark for which local patterns force global density limits in those networks.",
    "pdf": "papers/turan.pdf",
    "resources": [
      {
        "file": "extension/lean/Apex.lean"
      },
      {
        "file": "extension/lean/Blocks.lean"
      },
      {
        "file": "extension/lean/Cycles.lean"
      },
      {
        "file": "extension/lean/Finite.lean"
      },
      {
        "file": "extension/lean/Mixed.lean"
      },
      {
        "file": "extension/lean/Ordered.lean"
      },
      {
        "file": "extension/lean/Receiver.lean"
      },
      {
        "file": "extension/lean/Reserve.lean"
      },
      {
        "file": "extension/lean/Shadow.lean"
      },
      {
        "file": "extension/lean/Thinning.lean"
      },
      {
        "file": "output/pdf/continuation.pdf",
        "pdf": "papers/turan-cc6d2f74588a.pdf"
      }
    ],
    "result": {
      "status": "partial",
      "title": "Turán’s Tetrahedron Problem: Packing Triples",
      "summary": "The draft attains the conjectured density 5/9 under stated structural restrictions and reports a general upper bound of 0.557196563282232.",
      "verification": "The new ordering argument removes auxiliary conditions on links and internal edges. The unrestricted upper bound relies on a separate certificate.",
      "paper": "Six-root curvature tests for the Turán density of the tetrahedron",
      "at": "2026-12-17T05:29:45.009Z",
      "issued": "2026"
    },
    "eli5": "Take four dots and imagine that every triangle among them is a paper face. How many triangles can you add to a big collection of dots while making sure no four dots ever form a completely closed paper pyramid?",
    "animationAlt": "One face lifts from a rotating paper tetrahedron, leaving a missing triangle."
  },
  {
    "slug": "quantum",
    "title": "Complementary Measurements of a Qubit and a Qutrit",
    "folder": "Qubit–Qutrit Quantum Correlations",
    "question": "Can the sum of the classical correlations from two complementary measurements exceed the total quantum mutual information of a qubit and a qutrit?",
    "history": "The complementary correlations conjecture compares what different measurements reveal about the same state. In dimensions two and three, the draft reduces the choice of bases to standard and Fourier measurements.",
    "sources": {
      "LaTeX": "manuscript/main.tex",
      "Lean": "formal"
    },
    "updates": [
      {
        "at": "2026-12-17T05:28:50.042Z",
        "text": "For perturbations that keep both marginals fixed, the draft bounds the curvature of the information gap at a product state. It gives a sharp factor of one ninth multiplying a weighted sum of two conditional variances.",
        "result": {
          "status": "partial",
          "title": "Complementary quantum correlations for a qubit and a qutrit",
          "summary": "The draft establishes a local bound near product states when both qubit readouts are biased. The sign of the gap for general mixed states remains open here.",
          "verification": "The argument treats perturbations with fixed marginals and uses an integer matrix certificate for a covariance estimate.",
          "at": "2026-12-17T05:28:50.042Z"
        },
        "file": "manuscript/product.tex"
      },
      {
        "at": "2026-12-17T05:14:15.693Z",
        "text": "The draft replaces a single covariance estimate with a family of bounds for complementary qutrit measurements. For part of the parameter range, improving either coefficient requires weakening the other.",
        "file": "manuscript/front.tex"
      },
      {
        "at": "2026-12-17T01:10:41.395Z",
        "text": "For one entangled state, a channel that weakens one component gives a positive information gap where every real rotation in the tested family fails the comparison. The example shows why the channel choice matters.",
        "file": "manuscript/attenuation.tex"
      },
      {
        "at": "2026-12-17T00:48:46.465Z",
        "text": "The new comparison sends the second system through a channel chosen for the state. It tests whether the loss of information allows a three-outcome measurement to be handled by the existing binary argument.",
        "file": "manuscript/transfer.tex"
      },
      {
        "at": "2026-12-16T22:41:48.212Z",
        "text": "The two-product argument also applies when the conditional qubit biases from both qutrit measurements lie on one line. The draft uses the measured variances to test how far the biases can move away from that line while preserving the inequality.",
        "result": {
          "status": "partial",
          "title": "Complementary quantum correlations for a qubit and a qutrit",
          "summary": "The draft covers mixtures of two product states and a broader class with collinear conditional biases. It bounds any excess in the general case by less than 3.507% of the quantum mutual information.",
          "verification": "The new manuscript derives a variance test for two measurement settings. The unrestricted sign remains open.",
          "at": "2026-12-16T22:41:48.212Z"
        },
        "file": "manuscript/twoproduct.tex"
      },
      {
        "at": "2026-12-16T22:11:13.745Z",
        "text": "The draft obtains the conjectured inequality whenever the purity of the qutrit is at most 0.34375. This test works for every complementary measurement pair, regardless of the rank of the joint state.",
        "result": {
          "status": "partial",
          "title": "Complementary quantum correlations for a qubit and a qutrit",
          "summary": "The draft establishes the inequality for qutrit purity at most 0.34375 and bounds any excess in general by less than 3.507% of the quantum mutual information.",
          "verification": "Lean checks finite sign conditions for the purity criterion. The entropy, measurement and interval arguments remain in the manuscript.",
          "at": "2026-12-16T22:11:13.745Z"
        },
        "file": "manuscript/purity.tex"
      },
      {
        "at": "2026-12-16T21:43:23.869Z",
        "text": "A new test uses the qutrit state alone. Take its square root and subtract the average eigenvalue times the identity. If the diagonal in either measurement basis carries at least eleven seventeenths of the squared matrix norm, the draft obtains the conjectured inequality.",
        "result": {
          "status": "partial",
          "title": "Complementary quantum correlations for a qubit and a qutrit",
          "summary": "The draft gives a sufficient condition using the diagonal of the square root of the qutrit state. In general it bounds any excess by less than 3.507% of the quantum mutual information.",
          "verification": "The diagonal test uses the squared Hilbert–Schmidt norm of the traceless part and depends on auxiliary inequalities. The general sign remains open.",
          "at": "2026-12-16T21:43:23.869Z"
        },
        "file": "manuscript/cone.tex"
      },
      {
        "at": "2026-12-16T20:45:05.264Z",
        "text": "The draft describes which fractions of information two complementary measurements can recover about a single classical label. Two orthogonal pure signals suffice to realize every attainable pair. This gives a comparison case for the original question about two different readouts.",
        "file": "manuscript/region.tex"
      },
      {
        "at": "2026-12-16T19:55:09.932Z",
        "text": "The revised manuscript narrows the search for a violation. It argues that any negative local minimum must have rank six, the full dimension of the joint system. That sends the search toward states with all six eigenvalues positive.",
        "file": "manuscript/main.tex"
      },
      {
        "at": "2026-12-16T19:51:40.272Z",
        "text": "The earlier test required two conditional observables to commute with the qutrit state. The new argument needs only one. In particular, the draft covers the case where one qutrit readout retains all the information about its paired qubit measurement.",
        "file": "manuscript/onescore.tex"
      },
      {
        "at": "2026-12-16T19:14:02.379Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "The draft limits any qutrit overcount to less than 3.507%",
        "text": "For a nonproduct state, the new estimate puts the sum of the two measured correlations below 1.03507 times the total quantum mutual information. The conjecture asks whether the factor can be brought all the way down to one.",
        "file": "manuscript/ratio3.tex"
      },
      {
        "at": "2026-12-16T18:49:17.116Z",
        "milestone": true,
        "headline": "A sharp overcount in a broader measurement model",
        "text": "When the second system can have any finite dimension and its measurements are unrestricted, the draft gives a maximum overcount of about 0.01619 nats. The original problem imposes complementary measurements on a three-level system, so this calculation alone leaves that case open.",
        "file": "manuscript/maxgap.tex"
      },
      {
        "at": "2026-12-16T18:02:26.550Z",
        "text": "A single outcome can now suffice in the draft’s argument. If one outcome of either qutrit measurement has probability at least 68%, the proposed estimate gives a nonnegative correlation gap even when neither distribution is uniform.",
        "file": "manuscript/peak.tex"
      },
      {
        "at": "2026-12-16T17:42:42.238Z",
        "milestone": true,
        "headline": "One uniform qutrit measurement suffices in the new argument",
        "text": "The draft derives a nonnegative correlation gap when either qutrit measurement gives all three outcomes equal probability. The other measurement can be biased. Its most likely outcome determines which of two estimates applies.",
        "file": "manuscript/fairbob.tex"
      },
      {
        "at": "2026-12-16T17:07:21.489Z",
        "text": "A new sufficient condition uses only the state of the three-level system. When its two measurement distributions reconstruct that state in the proposed way, the draft derives a nonnegative gap without further assumptions on the correlations.",
        "file": "manuscript/marginal.tex"
      },
      {
        "at": "2026-12-16T16:19:40.346Z",
        "file": "manuscript/main.tex",
        "milestone": true,
        "headline": "Two families satisfy the correlation bound",
        "text": "The manuscript covers mixtures of two product states and states classical in any qutrit basis. A negative gap for a general state would still overturn the conjecture."
      },
      {
        "at": "2026-12-15T21:08:17.159Z",
        "file": "manuscript/commuting.tex",
        "text": "The two measurement tables need not match. The extension studies when the observables still have enough shared structure for the earlier comparison to apply."
      },
      {
        "at": "2026-12-15T19:06:37.793Z",
        "file": "manuscript/qubit.tex",
        "text": "The curvature calculation on the qubit side also works when the second system has more than three levels."
      },
      {
        "at": "2026-12-15T19:04:40.694Z",
        "file": "manuscript/minima.tex",
        "text": "A putative negative minimum might lie on the boundary of the state space. Zero eigenvalues and empty cells in the measurement tables need separate treatment there."
      },
      {
        "at": "2026-12-15T18:44:17.707Z",
        "file": "manuscript/line.tex",
        "text": "A mixture of two product states gives a single mixing parameter. Varying that parameter lets the proof compare entropy along a line."
      },
      {
        "at": "2026-12-15T18:00:04.372Z",
        "file": "manuscript/gibbs.tex",
        "text": "Hold the observed measurement data fixed and maximize entropy. The resulting formulation leaves just four independent interaction parameters in the Hamiltonian."
      },
      {
        "at": "2026-12-15T17:24:04.055Z",
        "file": "manuscript/dual.tex",
        "text": "Recast the inequality as a global optimization test. This separates the question about all physical states from the local curvature calculation along one family."
      },
      {
        "at": "2026-12-15T16:20:25.966Z",
        "file": "manuscript/equality.tex",
        "text": "If one qubit measurement gives equally likely outcomes, an existing inequality applies. Examining when equality occurs helps identify states near which a numerical search could be misleading."
      },
      {
        "at": "2026-12-15T15:18:52.531Z",
        "file": "manuscript/anchors.tex",
        "text": "At a product state the systems share no information. Perturbing such a state tests how the two measured correlations grow relative to the total correlation."
      },
      {
        "at": "2026-12-15T15:17:36.246Z",
        "file": "manuscript/covariance.tex",
        "text": "Two qutrit observables diagonal in different bases need not vary independently. A sharp covariance inequality limits the simultaneous fluctuations available to both measurements."
      }
    ],
    "field": "Quantum information",
    "formula": "ℂ² ⊗ ℂ³",
    "goal": "The target is a nonnegative gap. Start with all the information the systems share and subtract what the two complementary measurement settings reveal. A proof would show that adding the two readouts never exceeds the original total.",
    "impact": "A general bound would clarify how much of the same underlying quantum correlation can appear in two incompatible readouts. A counterexample would show where those readouts can count more correlation than this proposed budget allows.",
    "pdf": "papers/quantum.pdf",
    "resources": [
      {
        "file": "formal/Anchor.lean"
      },
      {
        "file": "formal/Front.lean"
      },
      {
        "file": "formal/LiftGrid.lean"
      },
      {
        "file": "formal/Marginal.lean"
      },
      {
        "file": "formal/OneLabel.lean"
      },
      {
        "file": "formal/Purity.lean"
      },
      {
        "file": "formal/Score.lean"
      },
      {
        "file": "formal/Swap.lean"
      },
      {
        "file": "formal/Table.lean"
      },
      {
        "file": "output/pdf/qutrit-information-region.pdf",
        "pdf": "papers/quantum-dd79ef2be4e7.pdf"
      },
      {
        "file": "output/pdf/sharp-product-curvature.pdf",
        "pdf": "papers/quantum-3d8362d718b1.pdf"
      },
      {
        "file": "output/pdf/sharp-qubit-bound.pdf",
        "pdf": "papers/quantum-f36e9deb7f5d.pdf"
      },
      {
        "file": "output/pdf/two-product-terms.pdf",
        "pdf": "papers/quantum-abcb747a69b1.pdf"
      }
    ],
    "result": {
      "status": "partial",
      "title": "Complementary Measurements of a Qubit and a Qutrit",
      "summary": "The draft establishes a local bound near product states when both qubit readouts are biased. The bound for general mixed states remains open.",
      "verification": "The argument treats perturbations with fixed marginals and uses an integer matrix certificate for a covariance estimate.",
      "paper": "Complementary quantum correlations for a qubit and a qutrit",
      "at": "2026-12-17T05:28:50.042Z",
      "issued": "2026"
    },
    "eli5": "One quantum object has two possible answers, and another has three. If you ask them two different kinds of questions, can the two scores together look bigger than everything they share?",
    "animationAlt": "Two paper measurement frames with two and three markers turn between reading directions."
  },
  {
    "slug": "matrix",
    "title": "Can Two 3 × 3 Matrices Be Multiplied in 22 Products?",
    "folder": "3×3 Matrix Multiplication with 22 Products",
    "question": "Can two 3 × 3 matrices be multiplied using just 22 scalar multiplications when additions and fixed linear combinations are free?",
    "history": "The usual formula uses 27 products. Laderman brought that down to 23. This search asks how far a shorter formula would have to depart from his construction.",
    "sources": {
      "LaTeX": "note.tex",
      "Lean": "Laderman.lean"
    },
    "updates": [
      {
        "at": "2026-12-17T05:27:40.038Z",
        "text": "Choose any two-dimensional row space and any two-dimensional column space. The new argument limits how many factors can fit inside their rectangular block. A 22-product formula can put at most six there, even over the rationals or complex numbers.",
        "result": {
          "status": "active",
          "title": "Can 22 products multiply two 3 × 3 matrices?",
          "summary": "The draft gives a necessary restriction on rectangular blocks over any field. A 22-product formula could still satisfy that restriction.",
          "verification": "The block bound applies to each of the three factors separately. It does not prove that a 22-product formula is impossible.",
          "at": "2026-12-17T05:27:40.038Z"
        },
        "file": "binary/hook.md"
      },
      {
        "at": "2026-12-17T01:21:20.801Z",
        "text": "A plane containing six first factors would have to miss the center. The draft narrows that case to seven plane types and shows that all six positions must be distinct.",
        "file": "binary/missplane.md"
      },
      {
        "at": "2026-12-17T00:29:29.406Z",
        "text": "Suppose four first factors lie on a line through the center inside a row space. After that row is deleted, at least three of the remaining matrices must have rank two, according to the new binary test.",
        "result": {
          "status": "active",
          "title": "Can 22 products multiply two 3 × 3 matrices?",
          "summary": "The draft imposes a rank condition after deleting a row when four factors lie on a line through the center. The general 22-product question remains open here.",
          "verification": "The test assumes a binary collision and a specific line in a row space. Its conclusions concern the two-element field.",
          "at": "2026-12-17T00:29:29.406Z"
        },
        "file": "binary/split16.md"
      },
      {
        "at": "2026-12-16T22:39:42.001Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "The plane bound now covers every type",
        "text": "Two additional calculations handle plane types 411 and 413. In a binary W expansion, every plane through the center now has a reported limit of five occurrences, counting both copies of the center.",
        "result": {
          "status": "active",
          "title": "Can 22 products multiply two 3 × 3 matrices?",
          "summary": "The draft limits every plane through the center of a binary W expansion to five occurrences. The general 22-product question remains open here.",
          "verification": "The argument combines quotient searches with rank, row and line bounds over the two-element field. It does not require restricting the search to known algorithms.",
          "at": "2026-12-16T22:39:42.001Z"
        },
        "file": "binary/planes.md"
      },
      {
        "at": "2026-12-16T22:11:16.209Z",
        "text": "Count repeated factors each time they occur in a binary W expansion with 23 products. In each of the three positions, the draft bounds the count by eight in any four-dimensional subspace and eleven in any five-dimensional subspace.",
        "result": {
          "status": "active",
          "title": "Can 22 products multiply two 3 × 3 matrices?",
          "summary": "New subspace bounds constrain binary W expansions independently of how close they are to known formulas. The general 22-product question remains open here.",
          "verification": "The argument uses quotient ranks and row and column bounds over the two-element field. It does not exclude formulas over the rationals or complex numbers.",
          "at": "2026-12-16T22:11:16.209Z"
        },
        "file": "binary/blockcross.md"
      },
      {
        "at": "2026-12-16T21:43:03.478Z",
        "text": "Suppose exactly four of the 23 first factors lie on a line over the two-element field. The draft shows that the other 19 products give linearly independent pairs in all three pairings, after projecting the first factors modulo the line.",
        "result": {
          "status": "active",
          "title": "Can 22 products multiply two 3 × 3 matrices?",
          "summary": "The draft derives three independence tests for the 19 products outside a line containing four first factors in a binary 23-product decomposition. The general 22-product question remains open here.",
          "verification": "The argument uses ranks and finite tests over the two-element field. It does not rule out a 22-product formula over the rationals or complex numbers.",
          "at": "2026-12-16T21:43:03.478Z"
        },
        "file": "binary/fourpairs.md"
      },
      {
        "at": "2026-12-16T21:12:59.644Z",
        "text": "In the binary search, count both copies of the central factor. The draft rules out six occurrences in a plane through that center for five specific plane types, without restricting the other two factors.",
        "result": {
          "status": "active",
          "title": "Can 22 products multiply two 3 × 3 matrices?",
          "summary": "The binary search excludes five types of planes containing six occurrences through the center of a candidate collision. The general 22-product question remains open here.",
          "verification": "The exclusion uses finite searches over the two-element field. The separate Lean check concerns a 23-product formula.",
          "at": "2026-12-16T21:12:59.644Z"
        },
        "file": "binary/planes.md"
      },
      {
        "at": "2026-12-16T20:40:51.024Z",
        "text": "Across all 64,159 catalogue records, the binary search tested three cyclic orientations of each formula. In each test, a candidate collision would need at least three of its twenty ordinary paired factors outside the reference span.",
        "result": {
          "status": "active",
          "title": "Can 22 products multiply two 3 × 3 matrices?",
          "summary": "The new binary tests exclude collisions that keep at least 18 of 20 ordinary paired factors in a tested reference span. The general 22-product question over the rationals or complex numbers remains open here.",
          "verification": "The draft reports 192,477 catalogue tests over the two-element field, including repeated spans. Lean checks the separate 23-product identity.",
          "at": "2026-12-16T20:40:51.024Z"
        },
        "file": "binary/spans.md"
      },
      {
        "at": "2026-12-16T20:05:43.565Z",
        "text": "The binary search grouped candidate triples by symmetry and tested 1,469 representatives. The draft reports that 148 admit no valid labeling, and an extra restriction rules out another 77. Passing both tests still leaves the problem of completing a formula.",
        "file": "binary/incidence.md"
      },
      {
        "at": "2026-12-16T19:48:17.248Z",
        "text": "A new equality test links all three factors of a product. In the projected problem, if every representative of the first factor is invertible and the rank bound is tight, the other two matrices must each have rank at least two in dimension three.",
        "file": "binary/missing.md"
      },
      {
        "at": "2026-12-16T19:13:50.556Z",
        "text": "When a rank-one point repeats in a 23-term binary expansion, project away that point. The new rank inequality forces at least three of the remaining 21 factors to have no rank-one representative in the quotient.",
        "file": "binary/missing.md"
      },
      {
        "at": "2026-12-16T18:34:03.187Z",
        "text": "Over the two-element field, fix a nonzero column vector and pair it with every possible row vector. The draft finds that at most six first factors in a 23-term decomposition can come from this family, counting repetitions. An example attains six.",
        "file": "binary/rows.md"
      },
      {
        "at": "2026-12-16T17:55:10.851Z",
        "text": "For the proposed binary collision, the draft limits any line containing an invertible matrix to three factors in the expanded list of 23 terms. The restriction applies separately in each of the three positions and leaves the unrestricted rank question open.",
        "file": "binary/README.md"
      },
      {
        "at": "2026-12-16T17:49:46.451Z",
        "text": "The binary search now separates checking the archived coverage tables from rebuilding the search trees. The first check can catch missing cases in the records. Establishing that each search really has no solution requires the full replay.",
        "file": "binary/replay.py"
      },
      {
        "at": "2026-12-16T16:52:05.552Z",
        "text": "Projecting away one particular line over the binary field removes two terms from a known 23-product scheme. The draft reports rank 21 for that smaller problem. Recovering the lost directions is still a separate hurdle.",
        "file": "binary/class484.md"
      },
      {
        "at": "2026-12-16T14:39:17.226Z",
        "file": "three_poles.md",
        "text": "A separate calculation asks how three rank-one terms with denominators can add up to an integral tensor. The unrestricted 22-product question remains open here."
      },
      {
        "at": "2026-12-16T14:38:13.383Z",
        "file": "search/projection.tex",
        "milestone": true,
        "headline": "A shorter formula must leave Laderman’s span",
        "text": "In any formula with 22 terms or fewer, at most 16 paired matrices can lie in Laderman’s reference span. The restriction applies to each pairing of the three factors."
      },
      {
        "at": "2026-12-16T14:31:13.341Z",
        "file": "search/README.md",
        "text": "The paired-span search groups two factors together and leaves the output weights free. This lets a single obstruction cover several choices of output coefficients."
      },
      {
        "at": "2026-12-16T14:30:42.267Z",
        "file": "support.py",
        "text": "Keep only the positions of Laderman’s nonzero coefficients. Propagating which entries have to vanish tests how much freedom remains before choosing numerical values."
      },
      {
        "at": "2026-12-16T14:23:37.774Z",
        "file": "collision.py",
        "text": "Two terms with denominators can cancel each other. The modular test asks which pairs can survive reduction modulo four, before attempting to lift them to rational numbers."
      },
      {
        "at": "2026-12-16T14:18:45.405Z",
        "file": "finite/README.md",
        "text": "The finite-field calculation can work through a list of symmetry classes. Passing from that list to a claim over the rationals requires controlling what happens to denominators."
      },
      {
        "at": "2026-12-16T14:15:58.684Z",
        "file": "independent.py",
        "text": "A second checker feeds in matrices with one nonzero entry. These tiny examples isolate individual products and let the two implementations be compared directly."
      },
      {
        "at": "2026-12-16T14:14:22.536Z",
        "file": "test_checker.py",
        "text": "Deliberately perturb a known formula and check that the verifier rejects it. A mistake affecting just one coefficient makes a sensitive test of the comparison."
      },
      {
        "at": "2026-12-16T14:14:03.155Z",
        "file": "Laderman.lean",
        "text": "The Lean check recovers all 729 coefficients of Laderman’s identity. This gives the search a known working example."
      },
      {
        "at": "2026-12-16T14:11:35.126Z",
        "file": "checker.py",
        "text": "Expand each proposed product and compare the coefficient of every input pair in every output. Nine choices on each side and nine outputs produce 729 tests."
      }
    ],
    "field": "Algebra",
    "formula": "3 × 3 → 22?",
    "goal": "A positive answer would be a list of 22 products of linear combinations of entries, together with instructions for reconstructing all nine outputs. The same list has to work for every pair of matrices over the chosen field.",
    "impact": "A shorter formula would be a new building block for fast matrix multiplication. A lower bound would explain why a small, thoroughly studied operation resists one more reduction in its multiplication count.",
    "pdf": "papers/matrix.pdf",
    "result": {
      "status": "active",
      "title": "Can Two 3 × 3 Matrices Be Multiplied in 22 Products?",
      "summary": "The draft gives a necessary condition for a class of rectangular blocks. It leaves open whether a formula using 22 products exists.",
      "verification": "The block bound applies to each of the three factors separately. It does not prove that a 22-product formula is impossible.",
      "paper": "Testing length 22 for 3 × 3 matrix multiplication",
      "at": "2026-12-17T05:27:40.038Z",
      "issued": "2026"
    },
    "eli5": "Imagine two tic-tac-toe boards filled with numbers. There’s a recipe that blends the numbers to fill a third board. Can a clever recipe get the same answer with only 22 multiplication steps?",
    "animationAlt": "Two cut-paper 3 × 3 grids feed into a third as individual tiles lift."
  },
  {
    "slug": "tsp",
    "title": "The Four-Thirds Bound for Metric Traveling Salespeople",
    "folder": "(43) Traveling-Salesperson LP Gap",
    "question": "Is the cheapest full tour always at most four thirds as expensive as the subtour linear program’s fractional solution?",
    "history": "Known examples approach 4/3. Earlier computations compared tours on small numbers of cities. This project instead counts how many extra edges carry positive weight.",
    "sources": {
      "LaTeX": "manuscript",
      "Lean": "lean"
    },
    "updates": [
      {
        "at": "2026-12-28T19:09:49.045Z",
        "headline": "When do thirds and quarters suffice?",
        "text": "On a trivalent tight-cut tree with at most two branch points after removing the leaves, every extreme solution uses multiples of one-third or multiples of one-quarter. An eleven-city example with three branch points needs sixths.",
        "file": "research/branch-matching.md"
      },
      {
        "at": "2026-12-28T15:40:16.757Z",
        "headline": "Can one walk distribution control many groups of roads?",
        "text": "A construction replaces each city with smaller sites so that nested groups of roads can be tracked together. If the expanded graph admits a balanced distribution, every prescribed group of weight one has odd total multiplicity with probability two-thirds. Existence remains open.",
        "file": "research/incidence-groups.md"
      },
      {
        "at": "2026-12-28T14:38:19.768Z",
        "headline": "Can doubled links always be kept separate?",
        "text": "An eleven-city family shows why reserving separate outcomes for doubled links can fail. A different construction with 960 connected walks still meets the four-thirds bound throughout the family. The general conjecture remains open.",
        "file": "research/angle-reserve.md"
      },
      {
        "at": "2026-12-28T14:08:54.617Z",
        "headline": "Can neighboring cuts agree on which links they use?",
        "text": "Each edge of a tight-cut tree can have a distribution over link pairs that agrees with its neighbors on shared links. A 15-city example shows why these distributions can still fail to fit together at a branch. The four-thirds bound remains open.",
        "file": "research/quadratic-pairs.md"
      },
      {
        "at": "2026-12-28T13:25:16.964Z",
        "headline": "Equal weights can require different probabilities",
        "text": "In a 15-city example, links of weight one third cannot all use the same omission probability in the partial-cycle construction. A shared end probability must be at most one sixth, while a central one must be at least one third. The existing four-thirds construction achieves both.",
        "file": "research/terminal-pivots.md"
      },
      {
        "at": "2026-12-28T12:55:07.550Z",
        "headline": "From thirds to continuously varying link weights",
        "text": "The four-thirds construction now allows real weights on a trivalent tree of tight cuts. Each positive weight must be at least one quarter, and at most three links may cross between any two branches at a node. Four links of weight one quarter in the same angle remain outside this proof.",
        "file": "research/real-triples.md"
      },
      {
        "at": "2026-12-28T11:55:02.445Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "The four-thirds bound for weights in thirds on a tree of tight cuts",
        "text": "Suppose the cities are leaves of a tree whose internal nodes each have three branches. If every tree cut has total link weight two and every link weight is a multiple of one third, the construction gives 648 walks averaging exactly four thirds of the fractional cost. Shortcutting the cheapest gives a tour within the bound. The general conjecture remains open.",
        "file": "research/third-weights.md"
      },
      {
        "at": "2026-12-28T10:21:06.308Z",
        "headline": "When local choices must depart from the average",
        "text": "On eight cities, a mixture of 27 partial cycle configurations achieves the target average for every link. Forcing each active tree node to choose links in proportion to their fractional weights makes the same target impossible. Two enumerations agreed on all 39 eligible configurations.",
        "file": "research/local-angles.md"
      },
      {
        "at": "2026-12-28T08:21:20.766Z",
        "headline": "When keeping a cycle cover costs too much",
        "text": "On a 999-city example, three walks each meet the four-thirds target. Every walk that retains a spanning collection of disjoint cycles after expansion costs more, even if doubled edges count as cycles. This rules out a construction strategy and leaves the general conjecture open.",
        "file": "research/no-two-factor.md"
      },
      {
        "at": "2026-12-28T06:53:25.274Z",
        "headline": "A two-terminal test for the four-thirds bound",
        "text": "The draft shows how a violation of a local cost inequality would produce a finite counterexample by joining copies of a graph in a loop. Seven examples checked the construction, including two where a cut needed repair. None violated the bound.",
        "file": "research/terminal-fragments.md"
      },
      {
        "at": "2026-12-28T04:21:17.926Z",
        "headline": "A cycle packing formulation of the four-thirds bound",
        "text": "The draft turns a fractional tour into rings of positions, one ring per city. The question becomes whether enough simple directed cycles can visit every ring. All 5,832 cycles in two examples passed the checks. A general packing bound remains open.",
        "file": "research/transversal-cycles.md"
      },
      {
        "at": "2026-12-28T01:23:07.310Z",
        "milestone": true,
        "headline": "Expanding seven- and nine-city cycles",
        "text": "The draft expands several uniform cycles of length seven or nine within the four-thirds budget. Each contracted cycle needs exactly two incidences in every sampled route and prescribed average counts on its exterior links.",
        "file": "research/odd-rims.md"
      },
      {
        "at": "2026-12-27T22:03:00.000Z",
        "headline": "Matching edge frequencies can miss a route pattern",
        "text": "Two sampling rules use each road equally often on four cities. Yet one local pattern occurs once in six draws under one rule and never under the other. Matching road counts alone misses this difference.",
        "file": "research/boundary.md"
      },
      {
        "at": "2026-12-17T05:14:57.893Z",
        "text": "The cycle calculation starts with the vertices that need odd degree to match the edges outside the cycle. The draft gives conditions on the edge deficits and the frequency of these parity patterns that allow a connected extension.",
        "file": "manuscript/rim-local.tex"
      },
      {
        "at": "2026-12-17T00:47:42.558Z",
        "text": "For the path version, adding an edge between the endpoints turns a half-integral solution into a closed one. With at most 13 more positive edges than cities before that addition, the draft shows how to remove the added edge while keeping the graph connected.",
        "result": {
          "status": "partial",
          "title": "The 4/3 conjecture for metric traveling salespeople",
          "summary": "The draft gives the four-thirds tour bound with up to nine extra support edges, or 18 for half-integral points. A separate path comparison applies to half-integral points with up to 13 extra edges.",
          "verification": "The path argument uses Wang’s marked construction and a connectivity condition after deletion. The larger closed-tour limit alone does not establish that condition.",
          "at": "2026-12-17T00:47:42.558Z"
        },
        "file": "manuscript/half-path.tex"
      },
      {
        "at": "2026-12-16T13:58:42.401Z",
        "file": "PARKED.md",
        "text": "The search is paused pending an argument that works without a cap on the number of edges."
      },
      {
        "at": "2026-12-15T23:39:46.741Z",
        "file": "manuscript/sparse.tex",
        "text": "For arbitrary weights, the sparse case covers up to nine extra edges. The proof still depends on the size of the support."
      },
      {
        "at": "2026-12-15T23:13:59.470Z",
        "file": "manuscript/half.tex",
        "milestone": true,
        "headline": "Half-integral tours reach excess 18",
        "text": "When every edge weight is a multiple of one half, the draft reaches 18 edges beyond the number of cities."
      },
      {
        "at": "2026-12-15T21:28:49.647Z",
        "file": "notes/literature.md",
        "text": "A single feasible fractional point could disprove the bound if every tour cost more than 4/3 of its value."
      },
      {
        "at": "2026-12-15T18:50:04.746Z",
        "file": "notes/sixth.md",
        "text": "Replace the count of exchanged labels by the weight that crosses between groups. That change makes it possible to study small exchanges even with fractional weights."
      },
      {
        "at": "2026-12-15T18:41:16.240Z",
        "file": "notes/branch.md",
        "text": "Represent the nested tight cuts as a tree. The cities become leaves, so the number of branching points measures how complicated the fractional solution is."
      },
      {
        "at": "2026-12-15T18:18:24.635Z",
        "file": "notes/strip.md",
        "text": "A strip of paired vertices can sit inside a much larger graph. The reduction keeps the outside arbitrary so the calculation depends only on how the strip meets its surroundings."
      },
      {
        "at": "2026-12-15T18:05:58.329Z",
        "file": "notes/quarter.md",
        "text": "When multiplying by four clears all denominators, label the four copies separately. The walk rule must still work when two labels exchange places at a time."
      },
      {
        "at": "2026-12-15T17:52:33.540Z",
        "file": "notes/ports.md",
        "text": "Cut the graph into pieces and mark where the walk enters and leaves. The key question is whether local walks can be joined without spending twice on the same edge."
      },
      {
        "at": "2026-12-15T16:12:04.489Z",
        "file": "notes/ladder.md",
        "text": "A pair of parallel tracks gives a family of test instances. Lengthening the rails changes the support excess while keeping the local structure easy to inspect."
      },
      {
        "at": "2026-12-15T15:59:16.080Z",
        "file": "notes/parity.md",
        "text": "A matching argument tracks which endpoints still have odd degree after a transition. Those are the endpoints a later step has to repair before the walk closes."
      }
    ],
    "field": "Optimization",
    "formula": "4L / 3",
    "goal": "A proof would turn the fractional cost into a guarantee for every metric instance, regardless of the number of cities. If the relaxation costs $300, there must be a tour costing at most $400. The challenge is to explain why that last $100 always buys enough connectivity.",
    "impact": "A solution would quantify exactly how optimistic a standard relaxation for route planning can be. That would improve our understanding of approximation guarantees and help explain what information is missing from the relaxed model.",
    "pdf": "papers/tsp.pdf",
    "result": {
      "status": "partial",
      "title": "The Four-Thirds Bound for Metric Traveling Salespeople",
      "summary": "The draft proves the tour bound for support excess up to nine, or eighteen for half-integral solutions. The general fractional case remains open.",
      "verification": "The path argument uses Wang’s marked construction and a connectivity condition after deletion. The larger closed-tour limit alone does not establish that condition.",
      "paper": "The four-thirds bound by support excess",
      "at": "2026-12-17T00:47:42.558Z",
      "issued": "2026"
    },
    "resources": [
      {
        "file": "lean/Rim.lean"
      },
      {
        "file": "output/pdf/half.pdf",
        "pdf": "papers/tsp-eda3a86262cc.pdf"
      }
    ],
    "eli5": "A salesperson needs to visit every town and come back home. A shortcut calculator cheats a little by using fractions of roads. Is a real trip always at most a third longer than the calculator’s answer?",
    "animationAlt": "Paper town markers are connected first by faint fractional routes and then by a closed tour."
  },
  {
    "slug": "kissing",
    "title": "How Many Balls Can Touch One in Five Dimensions?",
    "folder": "Kissing Number in Dimension Five",
    "question": "How many identical balls in five dimensions can all touch a central ball of the same size without overlapping one another?",
    "history": "The project starts with four known arrangements of 40 balls and an upper bound of 43 reported by Tomar. The search for a 41st ball runs alongside an audit of the upper bound.",
    "sources": {
      "LaTeX": "note.tex",
      "Lean": "Seeds.lean"
    },
    "updates": [
      {
        "at": "2026-12-17T01:23:04.877Z",
        "text": "The Lean file checks the integer arithmetic in an eight-row separation argument. The input to the calculation still needs a separate check.",
        "file": "level2/SignedNine.lean"
      },
      {
        "at": "2026-12-16T22:29:55.126Z",
        "text": "The Lean file separates positive and negative contributions to the error in a polynomial estimate. It checks the final sign comparison assuming the coefficient bounds and matrix conditions supplied by other parts of the argument.",
        "file": "level2/Residual.lean"
      },
      {
        "at": "2026-12-16T20:56:23.355Z",
        "text": "The Lean argument now combines weighted inequalities for the four-point bound after clearing denominators. It assumes the required matrix inequalities, so checking the numerical matrices remains a separate step.",
        "file": "level2/WeakDual.lean"
      },
      {
        "at": "2026-12-16T20:48:07.871Z",
        "text": "The new Lean file checks integer inequalities that limit how many nearly touching neighbors two points can share. The geometric projection and the numerical optimization remain separate parts of the argument.",
        "file": "level2/NearContacts.lean"
      },
      {
        "at": "2026-12-16T19:43:04.157Z",
        "text": "At kernel degrees 14 and 24, the draft now gives exact witnesses keeping the relaxation above 43 even with edge weights through total degree twelve. Increasing the degree of the auxiliary sums of squares alone cannot make these tests exclude 43 balls.",
        "file": "level2/edge-bound.tex"
      },
      {
        "at": "2026-12-16T18:39:25.718Z",
        "text": "A sampled calculation gave a tempting value near 42.764. Exact tests then found inputs where the required inequality fails. The candidate cannot rule out 43 touching balls.",
        "file": "level2/edge-bound.tex"
      },
      {
        "at": "2026-12-16T17:59:25.974Z",
        "text": "Increasing the kernel degrees to 14 and 22 still leaves a value of at least 43.06577 in the relaxation with degree-nine edge inequalities. The new witnesses limit this approach to proving an upper bound of 42. They do not construct a packing of 43 balls.",
        "file": "level2/edge-bound.tex"
      },
      {
        "at": "2026-12-16T17:28:13.203Z",
        "text": "The search tests counting inequalities on a numerical distribution of quadruples. A negative value points to a constraint worth adding in the next run. An exact check would still be needed to certify an improved bound.",
        "file": "level2/counts.py"
      },
      {
        "at": "2026-12-16T17:13:45.039Z",
        "text": "Adding extra constraints around a pair of points still leaves the four-point relaxation above 43.0035 through degree eleven in the family tested. This limits the method while leaving the range of 40 to 43 unchanged.",
        "file": "level2/edge-bound.tex"
      },
      {
        "at": "2026-12-16T14:31:36.769Z",
        "file": "README.md",
        "text": "The audit covers the kernel data and one full matrix block. The search found no 41-point configuration, which leaves its existence undecided."
      },
      {
        "at": "2026-12-16T14:29:25.780Z",
        "file": "paired/robust.tex",
        "text": "What if the sixth pair is almost opposite? The robust version of the argument keeps an explicit margin so a small perturbation cannot escape the test."
      },
      {
        "at": "2026-12-16T14:25:41.969Z",
        "file": "universal/audit.tex",
        "text": "Four-point weights carry information lost when looking at triples alone. The audit derives two constraints using the sum of all the direction vectors."
      },
      {
        "at": "2026-12-16T14:25:01.406Z",
        "file": "barrier/proof.tex",
        "milestone": true,
        "majorMilestone": true,
        "headline": "A limit to what three-point tests can prove",
        "text": "The three-point relaxation studied in the note permits a value of 44.7 at every degree. Increasing the degree alone cannot give an upper bound of 43."
      },
      {
        "at": "2026-12-16T14:24:13.797Z",
        "file": "paired/expansion.tex",
        "text": "Assume a configuration of 43 contains five opposite pairs. Connect two of the remaining 33 directions when their inner product is sufficiently negative, then study the neighbors each one needs."
      },
      {
        "at": "2026-12-16T14:22:53.895Z",
        "file": "audit_snap.py",
        "text": "Widen the input intervals and rerun part of the archived checker. This tests how sensitive a verification step is to the original numerical boxes."
      },
      {
        "at": "2026-12-16T14:21:31.483Z",
        "file": "search/overlap.tex",
        "text": "Start from a known arrangement of 40 and ask how many original points could survive in a larger code. This measures the limits of improving a seed through local edits."
      },
      {
        "at": "2026-12-16T14:19:44.548Z",
        "file": "Seeds.lean",
        "text": "Integer and rational arithmetic and a Lean proof check the distances in all four 40-point arrangements."
      },
      {
        "at": "2026-12-16T14:17:51.053Z",
        "file": "paired/orthant.tex",
        "text": "Each opposite pair defines a line through the center. The signs of the projections onto those five lines divide the remaining points into groups that can be compared."
      },
      {
        "at": "2026-12-16T14:11:23.149Z",
        "file": "seeds.py",
        "text": "Generate the four reference arrangements from their coordinate descriptions. Exact coordinates make it possible to distinguish genuine contact from a rounded numerical near miss."
      }
    ],
    "field": "Geometry",
    "formula": "40 ≤ K₅ ≤ 43",
    "goal": "Place the contact directions on a unit sphere in five dimensions. Two directions must meet at an angle of at least 60°. A solution needs a configuration of some size N and a proof that N + 1 directions cannot fit.",
    "impact": "An exact answer would give a benchmark for high-dimensional packing and spherical codes. It would show whether existing constructions are optimal in a dimension where current methods still leave room between construction and exclusion.",
    "pdf": "papers/kissing.pdf",
    "resources": [
      {
        "file": "level2/Edge.lean"
      },
      {
        "file": "level2/NearContacts.lean"
      },
      {
        "file": "level2/Residual.lean"
      },
      {
        "file": "level2/SignedNine.lean"
      },
      {
        "file": "level2/WeakDual.lean"
      },
      {
        "file": "level2/edge-bound.pdf",
        "pdf": "papers/kissing-5862e8b19bea.pdf"
      }
    ],
    "result": {
      "status": "active",
      "title": "How Many Balls Can Touch One in Five Dimensions?",
      "summary": "The project starts from four arrangements of 40 balls and investigates whether a larger arrangement exists and which upper-bound methods could rule it out.",
      "verification": "Lean checks the seed arrangements and selected edge inequalities.",
      "paper": "Kissing in five dimensions",
      "at": "2026-12-16T14:25:01.406Z",
      "issued": "2026"
    },
    "eli5": "Put marbles around one marble so that every outside marble touches it. Now imagine space having five directions to move in instead of three. How many marbles fit around the middle one?",
    "animationAlt": "A three-dimensional illustration of paper spheres rotating around a central sphere."
  },
  {
    "slug": "gradient",
    "title": "How Large Can the Final Gradient Still Be?",
    "folder": "Worst-case Gradient-Descent Curve",
    "question": "After a fixed number of gradient steps from a point within a specified distance of a minimizer, how large can the final gradient norm be?",
    "history": "Taylor, Hendrickx and Glineur proposed an exact curve for smooth strongly convex objectives. Proving it requires both an upper bound and examples that reach it.",
    "sources": {
      "LaTeX": "manuscript/note.tex",
      "Lean": "lean/THG/Textbook.lean"
    },
    "updates": [
      {
        "at": "2026-12-17T01:21:50.430Z",
        "text": "The supplement distinguishes a sharp limit from a value an example actually reaches. Requiring a differentiable penalty can remove all maximizers, while imposing a common bound on how fast its gradient changes can lower the sharp value itself.",
        "file": "output/proximal_scope.pdf"
      },
      {
        "at": "2026-12-16T22:41:21.361Z",
        "text": "The revised manuscript states the range of normalized step sizes explicitly, including both zero and two. It also specifies that the ratio of strong convexity to smoothness can take either endpoint of the unit interval.",
        "file": "output/pdf/THG-Hexagon.pdf"
      },
      {
        "at": "2026-12-16T00:04:22.850Z",
        "file": "output/AUDIT.md",
        "text": "The project’s internal audit recommends clarifying endpoint conventions and where the first branch applies. It reports no defect in the estimate or its attainment."
      },
      {
        "at": "2026-12-15T23:58:32.700Z",
        "file": "independent/README.md",
        "text": "A second derivation tackles the final-gradient bound independently. Comparing its assumptions with the original statement helps expose missing endpoint cases."
      },
      {
        "at": "2026-12-15T17:59:54.074Z",
        "file": "notes/experiments.md",
        "text": "The numerical experiments help locate difficult step sizes. The proof can then be checked without relying on the accuracy of a floating-point optimizer."
      },
      {
        "at": "2026-12-15T17:59:08.033Z",
        "file": "manuscript/note.tex",
        "milestone": true,
        "headline": "The upper bound meets the worst-case examples",
        "text": "The manuscript reports a proof of Conjecture 3 across its full parameter range, including examples attaining the bound."
      },
      {
        "at": "2026-12-15T17:59:02.773Z",
        "file": "manuscript/verification.tex",
        "text": "Normalize the smoothness and initial radius to one. This puts numerical performance estimates for different runs on a common scale before comparing them with the formula."
      },
      {
        "at": "2026-12-15T17:59:02.727Z",
        "file": "manuscript/extensions.tex",
        "text": "Fix a trajectory attaining the bound and examine what it forces about the underlying function. The values seen along the run may determine only part of the objective."
      },
      {
        "at": "2026-12-15T17:54:55.568Z",
        "file": "manuscript/consequences.tex",
        "text": "Up to the switching point, a one-dimensional comparison can reproduce two final quantities at once. That gives a simpler model for studying a higher-dimensional run."
      },
      {
        "at": "2026-12-15T17:54:55.562Z",
        "file": "manuscript/stability.tex",
        "text": "If a run nearly reaches the worst case, how close must its path be to an exact maximizer? The stability argument studies that question on either side of the switch."
      },
      {
        "at": "2026-12-15T17:43:32.297Z",
        "file": "manuscript/primitive.tex",
        "text": "Replace a constant step by a prescribed sequence of step sizes. The extension asks which comparison arguments survive when the same update is no longer repeated."
      },
      {
        "at": "2026-12-15T17:41:54.807Z",
        "file": "lean/THG/Textbook.lean",
        "text": "The Lean statement uses gradients over the real numbers and allows the dimension and number of steps to vary."
      }
    ],
    "field": "Optimization",
    "formula": "‖∇f(xₙ)‖",
    "goal": "An exact worst-case formula gives a guarantee after a specified number of steps. Given the step size, smoothness, curvature and starting distance, it tells us how far the final gradient can still be from zero.",
    "impact": "A sharp bound would tell optimization researchers what slope they can guarantee after a fixed amount of work. An extremal example would identify what must change in the algorithm or its assumptions to obtain a better guarantee.",
    "pdf": "papers/gradient.pdf",
    "result": {
      "status": "proposed",
      "title": "How Large Can the Final Gradient Still Be?",
      "summary": "The draft proposes a sharp bound on the final gradient norm for fixed-step gradient descent and gives examples that attain it.",
      "verification": "The Lean statement covers the final bound for real gradients in arbitrary dimension.",
      "paper": "The worst-case final gradient norm of fixed-step gradient descent",
      "at": "2026-12-15T17:59:08.033Z",
      "issued": "2026"
    },
    "resources": [
      {
        "file": "output/ProximalStrict.lean"
      },
      {
        "file": "output/SmoothPenalty.lean"
      },
      {
        "file": "output/pdf/THG-Hexagon.pdf",
        "pdf": "papers/gradient-3b43f463131e.pdf"
      },
      {
        "file": "output/proximal_scope.pdf",
        "pdf": "papers/gradient-e406563a0407.pdf"
      }
    ],
    "hexagon": [
      {
        "id": "2612.03858v1",
        "title": "The worst-case final gradient norm of fixed-step gradient descent",
        "publishedAt": "2026-12-18T12:09:12.000Z"
      }
    ],
    "eli5": "Imagine walking downhill by taking the same kind of step each time. After a set number of steps, how steep could the ground under your feet still be?",
    "animationAlt": "A small paper ball walks down a stack of curved contour terraces."
  },
  {
    "slug": "snark",
    "title": "Can Ulrigg’s Snark Fit on a Two-Handled Surface?",
    "folder": "Ulrigg’s Genus-Two Snark",
    "question": "Can Ulrigg’s construction join snarks into a polyhedral graph on a surface with two handles?",
    "history": "The sphere and torus admit the required colorings. Ulrigg found counterexamples on orientable surfaces with at least three handles and conjectured that his construction cannot work with two.",
    "sources": {
      "LaTeX": "manuscript/main.tex",
      "Lean": "lean"
    },
    "updates": [
      {
        "at": "2026-12-17T01:03:54.971Z",
        "milestone": true,
        "majorMilestone": true,
        "headline": "The reverse search raises the size threshold",
        "text": "The two catalogue checks put a lower bound of 40 vertices on the central snark. Adding the reverse search through torus triangulations raises that bound to 42, or 60 vertices after gluing.",
        "result": {
          "status": "partial",
          "title": "Ulrigg’s genus-two snark construction",
          "summary": "The draft rules out central examples below 42 vertices under its enumeration assumptions. Whether a marked edge can yield the required torus embedding remains open.",
          "verification": "The 40-vertex bound depends on the completeness of the graph lists. The stronger bound also uses 21 irreducible torus triangulations and one reverse enumeration.",
          "at": "2026-12-17T01:03:54.971Z"
        },
        "file": "README.md"
      },
      {
        "at": "2026-12-16T13:58:42.404Z",
        "file": "PARKED.md",
        "text": "The catalogue bounds depend on which graphs were enumerated. There is no established upper limit on the size of a smallest failure, so the search is paused."
      },
      {
        "at": "2026-12-15T23:58:20.261Z",
        "file": "manuscript/main.tex",
        "milestone": true,
        "headline": "The search narrows to one site on a torus",
        "text": "The manuscript reduces the construction to a marked site on a torus. A known piece can supply the other side of the gluing."
      },
      {
        "at": "2026-12-15T23:58:15.530Z",
        "file": "manuscript/covers.tex",
        "text": "A short separating cycle cuts the surface into two sides. Tracking odd cycles across that separation gives a restriction that can also be studied on covering surfaces."
      },
      {
        "at": "2026-12-15T23:38:26.464Z",
        "file": "manuscript/opening.tex",
        "text": "Instead of listing ever larger snarks, start from torus triangulations, open a site and test the resulting cubic graph."
      },
      {
        "at": "2026-12-15T21:44:37.122Z",
        "file": "manuscript/expand.tex",
        "text": "A catalogue restricted to girth five omits graphs containing squares. Generating the square cases separately closes a gap in what a catalogue search can claim."
      },
      {
        "at": "2026-12-15T21:40:14.287Z",
        "file": "manuscript/intro.tex",
        "text": "A successful gluing would disprove the genus-two coloring statement. Ruling out this construction would still leave other routes to a counterexample."
      },
      {
        "at": "2026-12-15T21:40:07.725Z",
        "file": "manuscript/collar.tex",
        "text": "The square boundary severely constrains how triangles can surround it. The collar argument uses these local degree conditions to exclude a girth-six case independently of graph size."
      },
      {
        "at": "2026-12-15T21:39:30.135Z",
        "file": "manuscript/geometry.tex",
        "text": "Inspect the geometry of the patch before rebuilding the cubic graph. The arrangement of the boundary vertices constrains which identifications are possible."
      },
      {
        "at": "2026-12-15T20:08:26.838Z",
        "file": "manuscript/parity.tex",
        "text": "If every interior degree is even, the square patch satisfies extra parity conditions. The argument compares those conditions with the width of the patch."
      },
      {
        "at": "2026-12-15T18:04:35.812Z",
        "file": "manuscript/arms.tex",
        "text": "Study the piece attached to the other side of a separating cycle. Once an acceptable arm is available, the search can concentrate on the harder marked piece."
      },
      {
        "at": "2026-12-15T15:15:47.853Z",
        "file": "manuscript/factors.tex",
        "text": "Mark one edge and contract it. The central piece must then support a suitable torus map, which gives a smaller object to inspect before trying an entire gluing."
      }
    ],
    "field": "Topology",
    "formula": "g = 2",
    "goal": "A positive example needs more than a drawing on two handles. It must come from Ulrigg’s prescribed gluing of snarks, with faces meeting in the way a polyhedral embedding requires. Such an example would also obstruct the broader coloring claim.",
    "impact": "Settling the construction would clarify which coloring obstructions can coexist with a controlled embedding on a surface. It would also tell researchers whether to keep looking for a genus-two obstruction using this gluing method.",
    "pdf": "papers/snark.pdf",
    "result": {
      "status": "partial",
      "title": "Can Ulrigg’s Snark Fit on a Two-Handled Surface?",
      "summary": "The draft excludes small central examples under its enumeration assumptions. The marked-edge condition for the required torus embedding remains open.",
      "verification": "The 40-vertex bound depends on the completeness of the graph lists. The stronger bound also uses 21 irreducible torus triangulations and one reverse enumeration.",
      "paper": "The remaining torus problem",
      "at": "2026-12-17T01:03:54.971Z",
      "issued": "2026"
    },
    "resources": [
      {
        "file": "output/pdf/Ulrigg-genus-two.pdf",
        "pdf": "papers/snark-5aee226c1815.pdf"
      }
    ],
    "eli5": "Imagine a shape made of paper with two holes, like two doughnuts joined together. Can you draw a tricky road network on it without unwanted crossings, by gluing two smaller networks together?",
    "animationAlt": "Two paper rings form handles while strands trace and join across their surfaces."
  }
];
