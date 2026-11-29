<!-- Edit this file to change the presenter notes. -->

# ACCOUNT SECURITY AT SCALE

![Slide 1 preview](assets/slides/01.jpg)

<!-- key -->

Despite the title, I'm **not actually going to tell you much about passkeys today**. I suspect most
people in this room have either **shipped them** or are **well on their way**.

<!-- p -->

For the last couple of years, **passkeys** have been presented as something of a **silver bullet** —
they're **fast, convenient, phishing-resistant**, and generally the **best thing since sliced
bread**.

<!-- sub -->

And to be fair, **most of that is true**. I think passkeys are one of the **best things to happen to
authentication** in a very long time.

<!-- key -->

But we've already had plenty of talks explaining why passkeys are great. So I'd like to talk about
something slightly different: **what happens after you've shipped them**.

<!-- p -->

My name is **Roman**, and I'm a **Principal Security Engineer at Coupang**; before that — **Account
Security TL at Meta**, and the **eng lead of Android Security and Privacy org in London**.

# The plan was simple

![Slide 2 preview](assets/slides/02.jpg)

<!-- p -->

I've been involved in **passkey deployments at several companies**, and when we started, our
**thinking was pretty straightforward**.

<!-- sub -->

We had a problem with **account takeover**. Users' **passwords were phished**, **credentials
stuffed**, even **SMS OTPs were vished away**.

<!-- sub -->

Now we'll **build support for passkeys** → make it **incredibly easy** for users to create them →
**encourage everyone** to start using them → eventually **get rid of passwords altogether**, and a
huge chunk of our account security problems will disappear.

<!-- p -->

And it makes perfect sense, doesn't it? If there's **no password to steal → no password to phish**.
Users **don't have to remember anything**, and authentication becomes **easier + more secure** at
the same time.

<!-- q -->

**What could possibly go wrong?** Famous last words. Well, **quite a few things**, as it turned out.

# Enrolled ≠ Using ≠ Protected

![Slide 3 preview](assets/slides/03.jpg)

<!-- p -->

We started seeing things we **hadn't really anticipated**.

<!-- sub -->

Users would happily **create passkeys**, and then **never use them again**. Some (**most,
actually**) would **go back to signing in with passwords**. Some would **delete their passkeys
altogether**. Others would try to use them and discover the passkey they'd created **wasn't
available where they needed it**.

<!-- p -->

And these weren't only the people who **didn't understand technology** (although there were and are
quite a few who believe **passkeys are entirely unnecessary**). Sometimes users were doing
**perfectly reasonable things**, just **not what we'd expected** them to do.

<!-- sub -->

Meanwhile, we were looking at our **adoption numbers**, celebrating **enrolment milestones**, and
trying to understand why improvements in account security **weren't always what we'd hoped for**.
We'd built a really good **authentication mechanism**. **That part worked.**

<!-- key -->

But we'd made **quite a few assumptions** about what would happen once we put it in front of
**actual users**.

# The model we (naively) assumed

![Slide 4 preview](assets/slides/04.jpg)

<!-- p -->

We made this assumption — that **everyone makes**, I guess: there's **a user** → they have **an
account** → they have **a mobile device** which they use → they **create a passkey** and everything
works and all is well.

<!-- sub -->

It's a **nice, simple model**. And if everyone lived like this, passkey deployment would be
**remarkably straightforward**.

<!-- key -->

Sadly, for some reason, **actual people don't organise their lives around our authentication
architecture**.

# Real users do not fit a one-to-one model

![Slide 5 preview](assets/slides/05.jpg)

<!-- p -->

As you can imagine, **reality is a little more complicated**.

<!-- sub -->

People have **multiple accounts**. Some accounts are **shared between people**.

<!-- sub -->

People **share devices** — sometimes within families, sometimes at work.

<!-- sub -->

Some people have **five devices**, others have **one**, and that one might **not even be exclusively
theirs**.

<!-- ex -->

Think about **families sharing household accounts**, **businesses giving external agencies access**
to their accounts, or **shift workers using hundreds of shared terminals**.

<!-- p -->

And here's what makes this **particularly tricky**.

<!-- sub -->

When we looked at actual device usage, we found that **most people appeared to use just one primary
device, most of the time**. So, looking at the numbers, you might reasonably conclude that our
**original model works for almost everyone**.

<!-- warn -->

But those numbers **hide a lot of complexity**. They don't tell us whether someone **owns their
device**, whether **someone else uses the same account**, or whether they'll have **access to that
device tomorrow**.

<!-- sub -->

And we haven't even accounted for the **cloud sync accounts behind those passkeys**, which add yet
another set of relationships.

<!-- p -->

These **aren't obscure edge cases**. This is how people **live and work**. We can't expect all that
complexity to disappear just because we've introduced a better authentication mechanism.

<!-- q -->

So, let's start with one immediate consequence of all this complexity. We've helped someone create a
passkey. **What happens when they need to use it on another device?**

# Create once. Use anywhere. Really?

![Slide 6 preview](assets/slides/06.jpg)

<!-- p -->

**Second assumption:** once a user creates a passkey, it's **available everywhere they sign in**.

<!-- sub -->

In practice, if you create a passkey in **Apple Passwords on iOS** or **Google Password Manager on
Android**, and then sit down at a **Windows desktop browser** — or **switch mobile ecosystems** —
that credential **doesn't always follow you automatically**.

<!-- p -->

Now, standards like **FIDO CXP (Credential Exchange Protocol)** are a huge step forward for
**cross-ecosystem transfer**.

<!-- q -->

But even when portability is solved — which may definitely take a while — relying parties face
another question we uncovered in field research: **who actually controls the synchronisation
account?**

<!-- ex -->

In some **emerging markets**, users buy phones where a **shop pre-configured a shared Google
account** just to access the app store.

<!-- ex -->

In **mature markets**, **family members share cloud keychains** or household devices.

<!-- warn -->

If you **blindly trust a synced credential** without understanding **sync-account provenance**,
you're making a **massive, unverified assumption** about who owns that identity.

# Enrolment does not mean usage

![Slide 7 preview](assets/slides/07.jpg)

<!-- p -->

**Availability = only part of problem**. Even when PK available, **doesn't always fit how people use
product**.

<!-- sub -->

Remember **shared accts + external agencies**? Gets awkward — key reason we **can't strongarm
everyone to PKs without killing conversion**.

<!-- ex -->

**Instagram creator** + **social media manager / agency**: historically **share username + pwd**
(not recommending, but happens & **it works**). Now give them a **PK** on their phone cred manager →
**how share that** with someone managing acct from other side of world?

<!-- sub -->

Workarounds exist — **delegated access, cross-device authn, shared email accts** — none feels as
straightforward as handing over login details.

<!-- q -->

If solution = **fall back to pwd**, **what exactly have we achieved?**

<!-- p -->

Also: people **don't necessarily see security the way we do**.

<!-- ex -->

**Thailand user research:** some associated **extra authn steps w/ greater security** — receiving
**OTP**, typing it in, extra screen → **made them feel protected**. We remove all those steps & say
it's **much more secure**. Our view: huge improvement. **Theirs: removed what made authn feel
secure.**

<!-- p -->

So: users who **couldn't use PKs**, whose **workflows didn't fit**, or who **didn't see why
bother**. Can't fix just by easier **PK enrolment** or **cross-device flows**.

<!-- key -->

Accept that for foreseeable future, **different users need different ways to access accts**.

<!-- q -->

**Once we have multiple ways into an acct, how do we know which ones we can trust?**

# Different paths. Same account.

![Slide 8 preview](assets/slides/08.jpg)

<!-- p -->

So we've established that **passkeys aren't going to work for everyone**, at least not all the time.

<!-- sub -->

And that leaves us in a slightly awkward position. We'd love to **get rid of passwords altogether**,
and for many users that's absolutely where we should be heading. But we still need to deal with
people who've **lost their phones**, people whose **passkeys aren't available on a particular
device**, and all the other situations we've just discussed.

<!-- sub -->

We could simply tell these people that they're **out of luck**, but we'll be **out of business very
soon**, which would be unfortunate.

<!-- p -->

So we keep **alternative ways of getting into an account**: there's usually a **password
somewhere**, perhaps an **email-based recovery process**, **customer support**, and quite possibly a
collection of **existing sessions on different devices**.

<!-- warn -->

The trouble is that these mechanisms **weren't necessarily designed together**, and they certainly
**don't all provide the same level of assurance**. Yet, once someone gets through any of them, we
frequently **treat the resulting session in exactly the same way**.

<!-- sub -->

As far as the application is concerned, **the user is authenticated**. It may not particularly care
how that happened.

<!-- p -->

Now, we've all heard the argument about security being only as strong as the **weakest link**. I'm
not going to spend much time on that.

<!-- key -->

What I find more interesting is what happens when we take an **authentication that we're not
entirely confident about**, and use it to make **decisions that have rather serious consequences**.
**Let me give you an example.**

# Both passkeys verify. Their histories differ.

![Slide 9 preview](assets/slides/09.jpg)

<!-- p -->

Let's look at what happens when an attacker gets into an account through one of those **weaker side
doors** — say, a **phished session** or a **social-engineered recovery flow** — and immediately
**enrolls their own passkey, Passkey B**.

<!-- sub -->

Later, the legitimate owner notices something strange and **resets their password**. In many
implementations, resetting a password **revokes password-based sessions**, but **leaves Passkey B
untouched** because passkeys are treated as **"high-assurance credentials."**

<!-- warn -->

When **Passkey B signs a challenge tomorrow**, the cryptographic signature is **100% valid**. **The
maths works.**

<!-- key -->

But the maths only proves **possession of a registered private key** — it tells you nothing about
**enrollment provenance**: what kind of **session registered that key**, from **what device**, and
whether that session was **later found to be compromised**.

# A strong login does not guarantee a safe session

![Slide 10 preview](assets/slides/10.jpg)

<!-- p -->

Even when the legitimate owner signs in with **Passkey A**, **passkeys only authenticate the front
door**.

<!-- q -->

**What happens millisecond-two after Passkey verified?** Usually, the server mints a **bearer
session token or cookie**.

<!-- sub -->

If **infostealer malware**, an **accessibility overlay**, or **XSS** steals that token, the attacker
doesn't need to phish the passkey → they just **replay the session**.

<!-- p -->

Luckily, this exact problem is actually quite **solveable**, to an extent:

<!-- sub -->

1. **Binding sessions to hardware** via **DPoP** or emerging standards like **Device-Bound Session
Credentials (DBSC)**; 2. Using passkeys where they shine brightest in e-commerce — as 
a **frictionless, 1-second biometric step-up check** right before a sensitive action like 
**changing payouts** or **shipping to a new address**.

<!-- key -->

**Corollary** to that — **DPoP wouldn't survive app restore on the new device** — but with passkeys it
doesn't have to, as **getting back to the account takes only one tap**. 

# Authentication is not an on/off switch

![Slide 11 preview](assets/slides/11.jpg)

<!-- key -->

Going back to our **problem**: once logged in, most apps treat **authn = yes/no**. Authenticated == trusted. Think what
that means:

<!-- ex -->

Signed in with a **passkey on a device used for years**; or **recovered account via email 10 minutes
ago**; or **6-month-old session** — even if original login was legitimate, **somebody could have
stolen it since**.

<!-- p -->

**Very different situations**, yet treated **exact same way**. Improving authn only gets us so far →
to tackle ATO, **look beyond login itself**:

<!-- sub -->

Understand: **how credential was created**, **current session**, **device + behaviour familiar?**,
and **what user is actually trying to do**.

<!-- p -->

**Browsing storefront** ≠ **changing payout account**, **revealing sensitive personal information**,
or **replacing recovery credentials**.

<!-- sub -->

Combine **all available signals** → gauge **confidence in current session** → **better decisions**:
**continue**, **verify identity again**, or **stop operation altogether**.

<!-- key -->

**Authentication ≠ one-time login decision** you forget about.

<!-- p -->

Many look at this slide and say — *yeah, it's zero trust, seen that*.

<!-- warn -->

**Dirty secret from running this at scale:** try to build **real-time continuous risk
scoring/blocking first → you will fail**. Single-request real-time signals are **too noisy**; block
on them → **kill conversion**.

<!-- key -->

Cannot build real-time risk decisioning until you build **post-factor, time-series ATO detection**
showing actual compromise over **days and weeks** — which, yeah, means **looking at ATO happening
and essentially doing nothing**.

# Crossing from Authentication to a 3-Tier ATO Architecture

![Slide 12 preview](assets/slides/12.jpg)

<!-- p -->

Cross from authn into **ATO architecture** → a **single set of static rules cannot do everything**.
Split policies into **3 distinct tiers** on a **shared signal + policy engine**:

<!-- p -->

**1. Real-Time Prevention (Zero Trust access):**

<!-- sub -->

Rules must be **broad + relaxed** so you **never block legitimate shoppers**. Here PKs shine — not
just login, but **1-second biometric step-up challenge** on out-of-character actions. **Fingerprint
/ Face ID tap** = virtually frictionless → **near-zero GMV / conversion loss** for honest users.

<!-- p -->

**2. Post-Factor ATO Detection:**

<!-- sub -->

Real ATOs unfold over **days or weeks**: failed logins → unvetted session → recovery edit → new PK
enrollment. **Daily time-series batch engine** correlates sequences (+ **failed real-time step-ups**
as high-confidence signal) → labels compromised accts w/ **high precision** to train **ML
classifiers** (**ML groundtruth**) while **recovering those users**.

<!-- p -->

**3. Compromise Measurement:**

<!-- q -->

**Prove to CEO & Board that PKs or session binding reduced compromise?**

<!-- sub -->

Run **separate, non-blocking measurement tier** using **ultra-high-precision attacker fingerprints**
— deliberately **don't block on them in real time** so attackers aren't tipped off to rotate
infrastructure. Block ATO by all other means, measure via known fingerprints → **shows exactly where
you failed**.

<!-- key -->

Gives statistically rigorous **95% confidence interval** on **true compromise rates** + **hard
dollar savings**. Not every business can afford it, but if you can — **strongest measurement
signal** possible.

<!-- p -->

So we can **assess risk**, **challenge suspicious actions**, **detect missed compromises** — but
**one particularly difficult situation** remains.

# Recovery is a decision under uncertainty

![Slide 13 preview](assets/slides/13.jpg)

<!-- p -->

Now, there's one area where all of this becomes particularly difficult: **account recovery**.

<!-- ex -->

Imagine someone contacts support and says they've **lost their phone**. They can't use their
passkey, and they need access to their account. Perfectly reasonable. Happens all the time. **But
how do we know it's actually them?**

<!-- sub -->

We can check their **email**, verify their **phone number**, perhaps ask for **identity documents**.
And in some markets, **including Korea**, we have quite sophisticated **identity verification
mechanisms**.

<!-- warn -->

But here's the catch. **Proving someone's identity ≠ proving they legitimately control a particular
account.** And some of the evidence we might rely on could **itself have been compromised**.

<!-- q -->

**So what do we do?** We can't simply refuse to help people who've lost their credentials. But we
also **can't treat every successful recovery attempt as equivalent to a trusted authentication**.

<!-- p -->

This is where the **architecture we've just discussed** becomes particularly useful. We can combine
whatever evidence we have, **look for inconsistencies**, and make a **proportionate decision**:

<!-- sub -->

Sometimes we have enough confidence to **restore access**. Sometimes we might allow **limited
access** while **delaying sensitive changes** or requesting further verification. And sometimes we
simply **don't have enough evidence to proceed safely**.

<!-- p -->

And there's another scenario we need to consider. What if this wasn't just a lost phone? What if the
**account had already been compromised**, and we're now helping the legitimate owner regain access?
We've verified their identity and restored their access. Great.

<!-- q -->

**But have we actually got rid of the attacker?**

# Restore the account, not just the password

![Slide 14 preview](assets/slides/14.jpg)

<!-- warn -->

When an account compromise does happen, **resetting the password** — or even helping the user
**enroll a new passkey** — is **not remediation**.

<!-- p -->

While the attacker was inside, they may have: enrolled a **persistence passkey**, minted **parallel
sessions**, altered the **recovery email**, or added a **delegated operator**.

<!-- key -->

**True remediation means rolling back the account state:** revoking **suspect passkeys** enrolled
during the compromise window, terminating **active tokens**, re-verifying **recovery channels**, and
auditing **delegates**.

# You have passkeys. Now what?

![Slide 15 preview](assets/slides/15.jpg)

<!-- key -->

So, **you have passkeys — well done, you are halfway there**. But **passkeys are the beginning of
modern account security, not the finish line**.

<!-- p -->

As you leave today, take **three priorities** back to your engineering teams:

<!-- sub -->

1. **Measure protection, not adoption.** Enrollment ≠ usage, and usage is not necessarily
protection.

<!-- sub -->

2. **Secure the entire account lifecycle — not only login.** Ensure weaker alternative ways in do
not compromise your account security model.

<!-- sub -->

3. **Design for compromise from day 1** — assume account will be compromised. You detected it —
**how to make things right for the user?**

<!-- key -->

**Thank you very much, and stay safe. Would love to take your questions.**
