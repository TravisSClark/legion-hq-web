/* eslint-disable no-multi-str */
const keywords = {
  /**
   * TODO, finish current pass of keyword updates, consider expanding schema to make things a little nicer:
   *
   * {
   * 	"Keyword Name":{
   * 		"text":"...",
   * 		"summary"?:".." // allow expanding to full text for things like, idk, Loadout and Guardian
   * 		"keywords?:"e.g. Ion.keywords=["Ion Token"]
   * 	}
   * }
   *
   * Determine if parameterizing would be worth the squeeze; e.g. specify "Precise 1" and fill in formatted text,
   * or more pain-in-the-ass ones like Immune:X
   *
   */
  // Trooper and Vehicle keywords
  "Clone Trooper":
    "While attacking or defending, a Clone Trooper unit may spend 1 Aim, \
    Dodge, or Surge token belonging to another allied Clone Trooper unit \
    within 2 and in LOS as if the attacking or defending unit had that token.",

  "Creature Trooper":
    "Creature troopers: have notched bases, can reverse, can pivot even while engaged, cannot climb unless a keyword says otherwise, \
    can attack and withdraw during the same activation, and do not receive cover from barricades.",

  "Droid Trooper":
    "Droid troopers do not make 1 less action due to being Suppressed at the start of the Make Actions step. Cannot gain or resolve poison tokens.",

  "Emplacement Trooper":
    "Emplacement troopers:  have notched bases, can reverse, can pivot even while engaged, and cannot climb unless a keyword says otherwise.",

  "Flying Vehicle":
    "A unit that is attacked by a Flying Vehicle can benefit from Backup, even if the attacking Flying Vehicle is within 2. \
Flying Vehicles: Cannot be in Melee and cannot be Engaged. Cannot have the INFILTRATE or PREPARED POSITION keywords. \
Cannot Contest or hold Objective tokens, and cannot be chosen when resolving the effects of Objective Cards or Secondary Objective Cards. \
Cannot gain Card or Free Card actions from objective cards unless otherwise specified. Cannot make Standby actions and cannot have Standby tokens. \
They may make Evade actions: it gains COVER 1 until the start of its next Activation. When making an Attack action, a Flying Vehicle may \
Dogfight by declaring an opponent’s undeployed Flying Vehicle as a defender. While Dogfighting, treat the defending undeployed Flying Vehicle’s Battlefield \
Approach as its base when adding weapons with the FIXED: FRONT/SIDES/REAR keyword to the Attack Pool.",

  "Ground Vehicle":
    "Ground vehicles: have notched bases, can reverse, can pivot even while engaged, \
cannot climb unless a keyword says otherwise, can end a Move with some part of their \
base partially overlapping terrain, may not end a Move or be placed in a position \
where the miniature would be physically unstable or fall over or cause the angle of the \
miniature’s base to be greater than 45 degrees, \
can be in Melee but cannot be Engaged, have resiliency instead of courage, \
block LOS and provide heavy cover as if they were a piece of area terrain consisting of the volume of their Silhouette, \
and cannot be obscured nor have Cover as a result of being obscured during the Apply Dodge and Cover step.",

  "Heavy Droid Trooper":
    "Heavy droid troopers: do not make 1 less action due to being \
Suppressed at the start of the Make Actions step, cannot gain or resolve \
Poison tokens, have notched bases, can reverse, can pivot even while engaged, \
cannot climb unless a keyword says otherwise, \
can attack and withdraw during the same activation, and do not receive cover from barricades.",
  "Heavy Trooper":
    "Heavy troopers: have notched bases, can reverse, can pivot even while engaged, \
cannot climb unless a keyword says otherwise, \
can attack and withdraw during the same activation, and do not receive cover from barricades.",
  "Repulsor Vehicle":
    "Repulsor vehicles: have notched bases, can pivot even while engaged, \
cannot reverse or climb unless a keyword says otherwise, can end a Move with some part of their \
base partially overlapping terrain, may not end a Move or be placed in a position \
where the miniature would be physically unstable or fall over or cause the angle of the \
miniature’s base to be greater than 45 degrees, may Move onto or through or overlap impassable \
terrain, can be in Melee but cannot be Engaged, have resiliency instead of courage, \
cannot make the Stanby action or gain or spend Standby tokens, do not block LOS or obscure miniatures or provide cover, \
and cannot be obscured nor have Cover as a result of being obscured during the Apply Dodge and Cover step.",

  "Wookiee Trooper":
    "The first time a Wookiee Trooper unit makes a Climb during its Activation, it retains its Speed instead of its Speed becoming 1.",

  // General keywords

  "Area Terrain":
    "Some terrain features consist of an area of terrain containing multiple terrain elements inside a boundary or footprint, like a forest, craters, ruined buildings, or piles of rubble. The individual elements and their locations inside the area terrain are not relevant, only the boundary. When determining the size of area terrain, imagine a Silhouette beginning at the bottom of the area terrain and extending upwards to the tallest point of the terrain. The volume of this Silhouette is all part of the area terrain, and blocks line of sight. While drawing line of sight to or from a miniature that is overlapping a piece of area terrain, ignore that piece of area terrain. A miniature is always obscured while it is overlapping a piece of area terrain. It is up to the players to determine the height, the boundaries, special rules, and the type of Cover that area terrain provides.",
  "Asset Tokens": "Assets are valuable Objects that can be carried around.",
  "Point-of-Interest Tokens":
    "Also referred to as POIs. POIs represent critical locations, vantage points, or particularly \
interesting areas that armies attempt to Secure throughout \
a battle. When determining LOS, treat each POI as a piece of area \
terrain that provides heavy Cover. The Silhouette for a POI \
is 1” tall and as wide as the token. Miniatures, Advantage tokens, and other Objective tokens \
cannot overlap or be overlapped by POIs. POIs can be represented by a miniature on a 2-inch base \
instead of using a token. A POI represented by a miniature \
still counts as a token and does not count as a miniature for all rules purposes.",
  "Obstacle Terrain":
    "Obstacle terrain represents large or tall terrain features such as buildings, cliffs, or high walls. When a Trooper miniature wants to Move through or onto an obstacle terrain feature, it may have to make a Climb based on the obstacle terrain’s height.",

  // Unit keywords
  "Advanced Targeting":
    "When a unit with the Advanced Targeting X keyword makes an \
attack against an enemy unit with the unit type listed, during \
the Form Attack Pool step, it may gain X Aim tokens. A unit \
that uses the Advanced Targeting X keyword may only form 1 \
Attack Pool and skips the Declare Additional Defender step of \
the attack sequence.",

  Agile:
    "When a unit with the Agile X keyword makes a Standard Move \
as part of an action or free action, after the effect is resolved, it \
gains X Dodge tokens.",

  AI: "At the start of a unit with the AI keyword's Make Actions step, if \
it is on the battlefield and does not have a faceup Order token, and \
is Suppressed or has a Vehicle Damage token or is a Vehicle with half \
or more of its miniatures defeated or is a Flying Vehicle unit and \
was undeployed at the start of its Activationit must make 1 of the specified actions \
as its first action that Activation. Free actions \
do not satisfy the requirements of the AI keyword. If the unit with \
the AI keyword cannot make any of its listed actions, it makes \
1 fewer action during its Make Actions step.",

  Aid: "When this unit, if it is not Suppressed, would gain 1 or more \
Aim tokens, Dodge tokens, or Surge tokens, choose another \
allied unit that has the Affiliation or unit type listed within \
2 and in LOS of this unit. The chosen unit may gain 1 of \
those tokens instead. If the chosen unit does, this unit gains 1 \
Suppression token, if able",

  "Allies of Convenience":
    "Units with the Allies of Convenience keyword may issue Orders \
to allied Mercenary units regardless of Affiliation. Additionally, \
when building an army, players may include 1 extra Mercenary \
unit in their army regardless of Rank if there is at least 1 unit \
with the Allies of Convenience keyword, though they cannot \
take more units of a particular Rank than normally allowed.",

  Armor:
    "During the Modify Attack Dice step of the attack sequence, if \
the defending unit has the Armor X keyword, the defending \
player may cancel up to X hit results, removing those dice \
from the Attack Pool.",

  Arsenal:
    "A unit with the Arsenal X keyword can contribute X weapons to \
Attack Pools during the Form Attack Pool step. Each weapon or \
combination of weapons may form a new Attack Pool, but each \
weapon may only be added to 1 Attack Pool.",

  Associate:
    "During Army Building, a unit with the Associate keyword does \
not count its Rank towards the maximum Rank requirements \
for that Rank if a unit with the specified unit name is included \
in the same army.",

  "Ataru Mastery":
    "This unit can make up to 2 Attack actions during its Activation. \
When this unit attacks, after the attack is resolved, it gains \
1 Dodge token. When this unit defends, after the attack is \
resolved, it gains 1 Aim token.",

  "Attack Run":
    "At the start of its Activation, a unit with the Attack Run \
keyword may increase or decrease its Speed by 1 until the end \
of that Activation.",

  Barrage:
    "If a unit has the Barrage keyword, it may make 2 Attack actions \
during its Activation instead of 1 if it does not use the Arsenal \
keyword during that Activation.",

  Block:
    "When this unit is defending, if it spends 1 or more Dodge tokens \
during the Apply Dodge and Cover step, it gains SURGE:BLOCK until the end of that attack.",

  Bolster:
    "As a Card action or a Free Card action, this unit chooses up to \
X allied units within 2. Each chosen unit gains 1 Surge token.",

  Bounty:
    "During Setup, a unit with the Bounty keyword chooses an \
enemy OPERATIVE or COMMANDER unit. The chosen unit gains 1 Bounty token. \
After an allied unit with the Bounty keyword defeats an enemy \
unit that has 1 or more Bounty tokens with an attack or effect, \
the allied unit's controlling player scores 1 VP.",

  Cache:
    "During Setup, a unit with an equipped Upgrade Card that has \
the Cache keyword places the listed token(s) on the card with the \
Cache keyword. The unit may spend those tokens, even if \
any miniatures added to the unit with that card are defeated.",

  "Calculate Odds":
    "As a Card action or a Free Card action, this unit chooses an \
allied Trooper unit within 2 and in LOS. The chosen unit \
gains 1 Aim token, 1 Dodge token, and 1 Suppression token",

  Charge:
    "After a unit that has the Charge keyword makes a Move action \
during its Activation that brings it into base contact with an \
enemy miniature to start a Melee, it may make a free Attack \
action against that unit using only Melee weapons.",

  "Climbing Vehicle":
    "A unit with the Climbing Vehicle keyword can make Climb \
moves and treated as a Trooper unit for the purposes \
of Climbing.",

  "Command Vehicle":
    "An allied unit within 3 of a unit with the Command Vehicle \
  X keyword may treat their COURAGE as X when checking for Panic \
  if both units have the same Affiliation or Faction.",

  Compel:
    "After another allied non-Droid Trooper unit of the matching Rank or unit \
type within 2 of an allied unit with the Compel keyword \
Rallies and is Suppressed but not Panicked, at the start of its \
Make Actions step, it may gain 1 Suppression token to make a \
free Move action.",

  "Complete the Mission":
    "During Setup, for each allied unit with the Complete the \
Mission keyword, place an allied Priority Mission (Advantage) token on the \
battlefield within Contested Territory.\n\
While a unit with the Complete the Mission keyword is within \
1 of 1 or more allied Priority Mission tokens, that unit gains \
SURGE:BLOCK. When a unit with the Complete the Mission keyword \
attacks an enemy unit within 1 of 1 or more allied Priority \
Mission tokens, the attacking unit's Attack Pool gains the \
Critical 2 keyword.",

  Coordinate:
    "After a unit with the Coordinate keyword is issued an Order, \
it may issue an Order to an allied unit within 1 that has the \
unit name or unit type specified. A unit that has 1 or more unit \
names or unit types listed can only choose 1 of these listed unit \
names or unit types to issue an Order to using the Coordinate \
keyword. If a unit already has the Coordinate keyword and \
gains another instance of the keyword, the unit may choose \
which targets to issue an Order to from the multiple instances \
of the keyword; it does not issue 2 Orders.",

  Counterpart:
    "While building an army, this mini may be added to an X unit. (See Rulebook)",

  Cover:
    "When a unit with the Cover X keyword defends against a Ranged attack, during the Apply Dodge and Cover step, it increases its Cover by X",

  Cunning:
    "When determining priority, if there is a tie, the player who \
controls this unit is Favored until the end of the Round. A \
player that is Favored may reroll the die for determining which \
player chooses who has priority. If both players are Favored, \
neither player may reroll that die",

  "Danger Sense":
    "When a unit with the Danger Sense X keyword would remove \
any number of its Suppression tokens, it may choose to not \
remove up to X tokens, including 0.\n\
While a unit with the Danger Sense X keyword defends against \
an attack, it rolls 1 extra defense die during the Roll Defense \
Dice step for each Suppression token it has, up to X additional \
dice.",

  Dauntless:
    "After a non-Droid Trooper unit with the Dauntless keyword Rallies and is \
Suppressed but not Panicked, at the start of its Make Action \
step, it may gain 1 Suppression token to make a free Move \
action. \n\
A unit with the Dauntless keyword may not be affected by the \
Compel keyword.",

  "Death from Above":
    "When a unit with the Death From Above keyword attacks,\
the defending unit cannot use Cover to cancel hit a results\
during the Apply Cover step if the attacking unit's unit leader\
is overlapping a piece of non-area terrain of greater height than\
any terrain the defending unit's unit leader is overlapping.",

  Defend:
    "After a unit with the Defend X keyword is issued an Order, it \
gains X Dodge tokens.",

  Deflect:
    "While this unit is defending against a Ranged attack, it has SURGE:BLOCK. \
After the attack sequence is resolved, if 1 or more SURGE results in this unit’s defense roll were converted to BLOCK results, \
the attacker suffers 1 Wound. While this unit is resolving the Guardian X keyword it has SURGE:BLOCK. \
After the attack sequence is resolved, if 1 or more SURGE results in this unit’s Guardian X roll were converted to BLOCK \
results, the attacker suffers 1 Wound. While defending or using the Guardian X keyword against an \
attack made only with weapons that have the High Velocity keyword, the Deflect keyword has no effect. \
If the Deflect keyword causes the attacking unit to be defeated, the attack continues, and the defender can still suffer Wounds.",

  Demoralize:
    "After a unit with the Demoralize X keyword Rallies, add up to X \
total Suppression tokens to enemy units within 2",

  Detachment:
    "A unit with the Detachment keyword doesn't count against the \
maximum number of units of its Rank that can be included \
during Army Building. A unit with the Detachment keyword \
can be included in a player's army only if another unit that \
has the unit name or unit type specified and does not have the \
Detachment keyword is also included in that army. Each unit \
with the Detachment keyword needs its own matching specified \
unit. Additionally, during the Deploy in Prepared Positions \
step, a unit with the Detachment keyword gains the Infiltrate or \
Prepared Position keyword for the remainder of the game if its \
matching specified unit has that keyword.",

  Direct:
    "During the Issue Orders step of the Command Phase, a unit \
with the Direct keyword may issue an Order to an allied unit \
within 2 that has the unit name or unit type specified.",

  Disciplined:
    "After a unit with the Disciplined X keyword is issued an Order, \
it may remove up to X Suppression tokens.",

  Disengage:
    "A Trooper unit with the Disengage keyword can make Moves as \
normal while it is Engaged with a single enemy unit.",

  Distract:
    "As a Free Card action, a unit with the Distract keyword can \
choose an enemy Trooper unit within 2 and in LOS. Until the \
end of the Round, when the chosen enemy unit makes an attack, \
it must attack the unit that used the Distract action, if able. \n\
While the chosen enemy unit is attacking the unit with the \
Distract keyword, each miniature in the enemy unit must choose \
an eligible weapon to contribute to an Attack Pool. The enemy \
unit may only declare additional defenders and form additional \
Attack Pools if, after first forming an Attack Pool with eligible \
weapons, there are still weapons usable by miniatures in the unit \
that were not eligible to be added to the first Attack Pool. \n\
When a unit uses the Distract keyword, if it has the \
Inconspicuous keyword, it loses Inconspicuous until the end of \
the Round.",

  "Divine Influence":
    "Other allied EWOK Trooper units gain Guardian 2: C-3PO while they \
are within 1 and in LOS of an allied C-3PO. While allied \
EWOK Trooper units within 1 and in LOS of an allied C-3PO \
use Guardian X, they may cancel CRIT results as if they were HIT \
results.",

  "Djem So Mastery":
    "When a unit with the Djem So Mastery keyword defends \
against a Melee attack, during the Compare Results step, the \
attacking unit suffers 1 Wound if the attack roll contains 1 or \
more Blank results.",

  Duelist:
    "When a unit with the Duelist keyword makes a Melee attack, if \
it spends 1 or more Aim tokens during the Reroll Attack Dice \
step, the Attack Pool gains the Pierce 1 weapon keyword. While \
a unit with the Duelist keyword defends against a Melee attack, \
if it spends at least 1 Dodge token during the Apply Dodge and \
Cover step, it gains the Immune: Pierce keyword. \
A unit with the Duelist keyword gets these effects in addition to \
the normal effects of spending Aim or Dodge tokens.",

  Elusive:
    "This unit gains 1 Dodge token when one of the following conditions are met:. \
An enemy Flying Vehicle ends a Cruising Move or Combat Move with this unit in its front arc. \
An enemy unit Breaks Off and this unit is undeployed",

  Enrage:
    "When a unit with the Enrage X keyword has Wound tokens \
greater than or equal to X, that unit gains the Charge keyword \
and its COURAGE becomes “-”. If a unit with the Enrage X keyword has \
Wound tokens greater than or equal to X but removes Wound \
tokens through an effect so that it has fewer than X, it no longer \
benefits from the Enrage X keyword until it has Wound tokens \
greater than or equal to X again.",

  Entourage:
    "During Army Building, for each unit a player includes with \
the Entourage keyword, 1 unit specified by the Entourage \
keyword does not count its Rank towards the maximum Rank \
requirements for that Rank. This can allow a player to bring \
more units of a specific Rank than Rank requirements allow. \
In the Command Phase, during the Issue Orders step, a \
unit with the Entourage keyword may issue an Order to \
an allied unit within 2 that has the name specified by the Entourage keyword.\
Additionally, the unit specified by the Entourage keyword \
ignores the CORPS Rank requirement to provide Backup to the unit \
with the Entourage keyword.",

  Equip:
    "During Army Building, if a player includes a unit with the \
Equip keyword, that unit must equip the upgrades listed after \
the keyword.",

  Exemplar:
    "While attacking or defending, if an allied unit is within 2 \
and in LOS of 1 or more allied units that have the Exemplar \
keyword and share the same Faction or Affiliation as that \
attacking or defending unit, that attacking or defending unit \
may spend an Aim, Dodge, or Surge token belonging to 1 of \
those units with Exemplar as if that attacking or defending unit \
had the token.",

  "Expert Climber":
    "When a unit with the Expert Climber keyword makes a Climb, \
it may Move a vertical distance up to height 2.",

  "Eyes on the Prize":
    "While a unit with the Eyes on the Prize keyword has its unit leader \
within 1/2 range of 1 or more Objective tokens or is holding 1 or more Objectives, \
it has the listed keyword.",

  "Field Commander":
    "During Army Building, an army that includes one or more units \
with the Field Commander keyword may ignore the minimum \
COMMANDER Rank Requirement. At the start of each Command Phase, \
if a player has no undefeated COMMANDER units and if no allied units \
have a Commander token, this unit gains a Commander token. \
If this unit has a Commander token, allied units within 3 that \
share the same Faction or Affiliation treat this unit as a COMMANDER \
unit with COURAGE of 2. Additionally, a unit with the Field Commander keyword counts \
as a COMMANDER unit its Faction or Affiliation when playing Command Cards and when building a Command Hand.",

  "Fire Support":
    "After a unit with the Fire Support keyword is issued an Order, it \
gains a Standby token.",

  "Flexible Response":
    "During Army Building, this unit must equip X or more HEAVY WEAPON upgrades.",

  "Full Pivot":
    "When a unit with the Full Pivot keyword makes a Pivot, it may \
Pivot up to 360°.",

  Generator:
    "During the End Phase, a unit with the Generator X keyword \
may flip up to X inactive Shield tokens to their active side",

  Guardian:
    "While an allied Trooper unit within 1 and in LOS of a unit \
that has the Guardian X keyword defends against a Ranged \
attack, it may cancel up to X hit a results during the Modify \
Attack Dice step. For each hit result canceled in this way, the \
unit with the Guardian X keyword rolls 1 defense die matching \
the one on its Unit Card. After converting any defense surge \
results according to its surge chart or by using Surge tokens, the \
unit with the Guardian X keyword gains 1 suppression then suffers 1 Wound for each \
Blank result. A defending unit that has the Guardian X keyword \
used on it gains a Suppression token as normal. \
A unit cannot use Guardian X if the defending unit also has \
the Guardian X keyword. If multiple allied units can use the \
Guardian X keyword during an attack, the player who controls \
those units declares which unit is using the Guardian X \
keyword and resolves their ability before choosing whether to \
declare that another unit is using the Guardian X keyword. \
A unit cannot use Guardian X if it has a number of Suppression \
tokens equal to or greater than its COURAGE. \
The Pierce X keyword can be used to cancel block results on \
defense dice rolled by a unit using Guardian X; treat canceled \
block results as Blank results. After using Pierce X in this \
way, any unused Pierce X value can still be used to cancel block \
results rolled by the defending unit. \n\
Additionally, a unit with the Guardian X keyword cannot \
benefit from Backup and ignores the CORPS Rank requirement to \
provide Backup.",

  Guidance:
    "As a Card or Free Card action, a unit with the Guidance \
keyword may choose another allied unit of the specified \
unit type within 2. The chosen unit makes a free \
non-Attack action.",

  Gunslinger:
    "When a unit with the Gunslinger keyword reaches the Declare \
Additional Defender step, it may declare an additional defender \
and create an Attack Pool consisting solely of a Ranged weapon \
that has already been contributed to another Attack Pool. The \
Gunslinger keyword can only be used once per attack sequence.",

  "Hard Break":
    "As a Card action or a Free Card action, this unit may rotate \
its unit leader's base up to 90° to the left or right, keeping the \
center of the base in the same place.",

  "Heavy Weapon Team":
    "A unit with the Heavy Weapon Team keyword must equip a \
Upgrade Card. The miniature added to the unit with this \
Upgrade Card becomes the unit leader.",

  "Hold the Line":
    "While a unit with the Hold the Line keyword is engaged, it gains \
SURGE:HIT and SURGE:BLOCK.",

  Hover:
    "A unit with the Hover: Ground or Hover: Air X keyword can \
make Standby actions during the Make Actions step and can \
gain and spend Standby tokens. A unit with the Hover: Ground \
or Hover: Air X keyword can make Reverse Moves. \
A unit with the Hover: Ground keyword is treated as a Ground \
Vehicle by other units for all LOS purposes. For all other game \
effects, the unit is still treated as a Repulsor Vehicle. \
A unit with the Hover: Air X keyword ignores terrain of height \
X or lower while Moving and may end a movement overlapping \
such terrain.",

  Hunted:
    "During Setup, if 1 or more enemy units have the Bounty \
keyword, each unit with the Hunted keyword gains 1 \
Bounty token.",

  "I'm Part of the Squad Too":
    "A unit with the I'm Part of the Squad Too keyword is \
Contesting an Objective token if its unit leader is within 1 of \
that Objective token instead of 1/2.",

  "Immune: Blast":
    "While a unit with the Immune: Blast keyword is defending, the \
effects of the Blast keyword are ignored.",

  "Immune: Enemy Effects":
    "A unit with the Immune: Enemy Effects keyword ignores \
all enemy card effects and cannot be targeted by any enemy \
card effects.",

  "Immune: Melee":
    "Units with the Immune: Melee keyword cannot be targeted by \
Melee attacks and cannot be Engaged. Ranged weapons can be used against this unit \
even while in Melee with it.",

  "Immune: Melee Pierce":
    "While a unit with the Immune: Melee Pierce keyword is \
defending against a Melee attack, the attacker cannot use the \
Pierce X weapon keyword to cancel BLOCK results on defense dice \
during the Modify Defense Dice step. \
While a unit with Immune: Melee Pierce is using the Guardian \
X keyword during a Melee attack, the attacking unit cannot use \
the Pierce X keyword to cancel BLOCK results on defense dice rolled \
by that unit for the Guardian X keyword.",

  "Immune: Pierce":
    "While a unit with the Immune: Pierce keyword is defending, the \
attacker cannot use the Pierce X weapon keyword to cancel BLOCK \
results on defense dice during the Modify Defense Dice step. \
While a unit with Immune: Pierce is using the Guardian X \
keyword, the attacking unit cannot use the Pierce X keyword \
to cancel BLOCK results on defense dice rolled by that unit for the \
Guardian X keyword.",

  "Immune: Range 1 Weapons":
    "An Attack Pool that is assigned to a unit with the Immune: 1 \
Weapons keyword cannot contain weapons with a maximum \
Range of 1.",

  Impervious:
    "When an Attack Pool is being resolved against a unit with the \
Impervious Keyword, at the start of the Modify Defense Dice step, \
reduce that Attack Pool's Pierce X keyword value by 1, to a minimum of 0.",

  Incognito:
    "This unit:. Cannot be attacked by enemy Flying Vehicles. \
Cannot be attacked by units that are not within 1 of it. Cannot Contest Objectives. \
Cannot provide Backup. If this unit makes an attack or defends against an attack, it \
loses Incognito. Additionally, at the start of this unit's Activation it may choose \
to lose Incognito.",

  Inconspicuous:
    "While a unit with the Inconspicuous keyword has 1 or more \
Suppression tokens, attacking enemy units must target another \
unit, if able. When a unit with the Inconspicuous keyword \
Rallies, it may choose to not remove any number of Suppression \
tokens, including 0.",

  Independent:
    "At the start of the Activation Phase, if a unit with the \
Independent keyword does not have an Order token, that unit \
may gain X of the listed token(s) or make the listed action as a \
free action.",

  Indomitable:
    "When this unit Rallies, it rolls red defense dice instead of white defense dice.",

  Infiltrate:
    "When a unit with the Infiltrate keyword starts its Activation, \
if it is undeployed, it may Deploy by placing the unit leader of \
that unit completely within allied Territory. Then the remaining \
miniatures in that unit are placed in Cohesion with their unit \
leader and completely within allied Territory. Miniatures cannot \
overlap impassable terrain when they are placed using Infiltrate.",

  Inspire:
    "When this unit ends its Activation, remove up to X total \
Suppression tokens from other allied units within 2.",

  Interrogate:
    "When determining priority, if there is a tie and if this unit is \
within 1 of 1 or more enemy COMMANDER units or enemy units with \
the Field Commander keyword, the player that controls this \
unit becomes Favored until the end of the Round. A player \
that is Favored may reroll the die for determining which player \
chooses who has priority. If both players are Favored, neither \
player may reroll that die.",

  "Jar'Kai Mastery":
    "When this unit makes a Melee attack, at the end of the Convert \
Attack Surges step, it may spend any number of Dodge tokens. \
For each Dodge token spent in this way, change a Blank result \
to a HIT result or a HIT result to a CRIT result. A die may be chosen \
more than once in this way.",

  "Jedi Hunter":
    "When this unit attacks a unit that has a FORCE upgrade icon on \
its upgrade bar, the attacking unit gains SURGE:BLOCK until the end of the attack.",

  Jink: "When this unit defends against an enemy Ranged attack, before \
rolling its Cover Pool, it may gain a Jink token. While a unit has \
a Jink token, it rolls red defense instead of white defense dice \
when rolling its Cover Pool and cannot make attacks. At the \
end of this unit’s Activation, it loses all Jink tokens it has. A unit \
may only have 1 Jink token at a time.",

  Jump: "A unit that has the Jump X keyword can make the Jump X Card \
action any time it could make a Move action. The unit makes a \
Move action as normal and can ignore or end its movement on \
top of terrain that is height X or lower. While making a Move \
with the Jump X action, a unit ignores the effects of difficult \
terrain and other miniatures with a height equal to or lower \
than X. When making a Move with the Jump X action, a unit \
may place the Movement Tool overlapping impassable terrain \
but may not end its Move overlapping it. When a unit makes \
the Jump X action, measure height from that unit's starting \
position.",

  "Juyo Mastery":
    "While a unit with the Juyo Mastery keyword has 1 or more \
Wound tokens, it can make 1 additional action during its Make \
Actions step. A unit with Juyo Mastery may only make 2 Move \
actions during its Activation, including free actions.",

  "Latent Power":
    "When a unit with the Latent Power keyword ends its Activation, \
it may gain 1 Suppression token to roll 1 red defense die. If it \
does, on a SURGE result, choose an enemy unit within 1 of this \
miniature. The chosen unit gains 2 Suppression tokens and 2 \
Immobilize tokens. On a Blank result, remove 1 Wound or 1 \
Poison token from an allied non-Droid Trooper Trooper unit \
within 1 of this miniature.",

  "Low Profile":
    "When a unit with the Low Profile keyword would roll 1 or more \
defense dice during the Roll Cover Pool step, it rolls 1 fewer \
defense die and instead adds an additional BLOCK result to the \
Cover Pool after rolling.",

  "Makashi Mastery":
    "When this unit makes a Melee attack, during the Form Attack \
Pool step, it may choose one of its Attack Pools that contains \
a Melee weapon. If it does, reduce the Pierce X value of this \
Attack Pool by 1. The defender cannot use the Immune: Melee \
Pierce, Immune: Pierce, and/or Impervious keywords against \
this Attack Pool.",

  "Mandalorians Are Stronger Together":
    "When an allied unit with the Mandalorians Are Stronger Together \
keyword spend 1 or more Aim tokens during an attack, after the attack \
is resolved, it gains 1 Dodge token if it is within 2 or another allied \
unit with the Mandalorians Are Stronger Together keyword. \n\
When an allied unit with Mandalorians Are Stronger together keyword spend \
1 or more Dodge token during an attack, after the attack is resolved, it \
gains 1 Aim token if it is within 2 of another allied unit with the \
Mandalorians Are Stronger Together keyword.",

  Marksman:
    "A unit with the Marksman keyword may spend any number of \
Aim tokens after converting attack surges during the Convert \
Attack Surges step. For each Aim token spent in this way, \
instead of rerolling dice, change 1 Blank result to a HIT result, \
1 HIT result to a CRIT result, or spend 2 Aim tokens to change 1 \
Blank result to a CRIT result.",

  "Master of the Force":
    "When a unit with the Master of the Force X keyword ends \
its Activation, it may ready up to X of its exhausted Force \
Upgrade Cards.",

  "Master Storyteller":
    "As a Card action, a unit with the Master Storyteller keyword \
may choose up to X allied EWOK units within 2, where X is the \
current Round number. Each chosen unit gains 2 Surge tokens.",

  "Mechanized Infantry":
    "At the start of the Activation Phase, each unit with the \
Mechanized Infantry keyword may choose a different allied vehicle \
unit within range 2. If they do, the unit with the Mechanized Infantry \
keyword and the chosen unit gain 1 Aim or Dodge token.",

  Mercenary:
    "A unit with the Mercenary: Faction keyword is a Mercenary \
unit. The Faction(s) specified by the Mercenary: Faction \
keyword can include that unit in an army as a Mercenary unit.",

  Mobile:
    "When a unit on notched bases with the Mobile keyword makes a move, \
it skips rotating the unit leader's base step. It must make a free compulsory Move \
action at the start or end of its Make Actions step. It cannot Reverse. If it makes \
more than 1 non-compulsory Move action during its Activation, it may not claim Asset \
tokens during its Activation. If it has claimed an Asset token, it can make only 1 non-compulsory \
Move action during its Activation.",

  "My Mood Is Based On Profit":
    "Keywords and stats that have an X value on the Unit Card of a unit with \
    the My Mood is Based on Profit keyword have an X value equal to the number \
    of pips on the Command Card that unit’s controlling player most recently played \
    and revealed that Game, to a minimum of 1. If a player has not yet played and \
    revealed a Command Card this Game, treat X as 1 instead.",

  Nimble:
    "When a unit with the Nimble keyword defends against an attack \
and spends at least 1 Dodge token during any point of the attack \
sequence, after the attack is resolved, it gains 1 Dodge token.",

  Observe:
    "As a Card action, a unit with the Observe X keyword can \
choose an enemy unit within 3 and in LOS. The chosen \
enemy unit gains X Observation tokens. Observation tokens are \
removed during the Remove Tokens step of the End Phase. \
When an allied unit makes an attack, during the Reroll Attack \
Dice step it may spend any number of Observation tokens that \
belong to the defending unit. The attacking unit rerolls 1 attack \
die for each Observation token spent in this way. Observation \
tokens are spent 1 at a time, and the same die can be rerolled \
multiple times by spending subsequent Observation tokens \
or Aim tokens. An attacking unit may spend Aim tokens and \
Observation tokens in any order.",

  "One Step Ahead":
    "If 1 or more allied units have the One Step Ahead keyword, \
during the Resolve Command Card Effects step, after revealing \
Command Cards but before resolving Command Card effects, \
if the number of pips on the revealed Command Cards do not \
match, 1 allied unit with the One Step Ahead keyword on the \
battlefield may make a Speed-1 Move. If the number of pips do \
match, and there is 1 or more allied units with the One Step \
Ahead keyword on the battlefield, choose an allied unit on the \
battlefield. The chosen unit may make a Speed-1 Move.",

  Outmaneuver:
    "A unit with the Outmaneuver keyword can spend Dodge tokens \
to cancel CRIT results during the Apply Dodge and Cover step.",

  Override:
    "When an allied unit begins its Activation while within 3 of \
a unit that has the Override keyword, the unit that has the \
Override keyword may gain 1 Suppression token if it is not Panicked . \
If it does, the activating unit ignores the AI keyword during its Activation.",

  Plodding:
    "A unit with the Plodding keyword can only make 1 Move action \
during its Activation.",

  Precise:
    "Each time a unit with the Precise X keyword spends an Aim \
token during the Reroll Attack Dice step, it can reroll up to X \
additional attack dice per Aim token spent.",

  "Prepared Position":
    "During the Deploy in Prepared Positions step of Setup, a unit \
with the Prepared Position keyword may Deploy by placing the \
unit leader of that unit completely within allied Territory. Then \
the remaining miniatures in that unit are placed in Cohesion \
with their unit leader and within allied Territory. That unit then \
gains 1 Dodge token. Miniatures cannot overlap impassable \
terrain when they are placed using Prepared Position.",

  Programmed:
    "A unit with the Programmed keyword must equip at least 1 PROTOCOL \
Upgrade Card during Army Building.",

  "Pulling the Strings":
    "As a Card action, a unit with the Pulling the Strings keyword \
may choose another allied Trooper unit within 2. The chosen \
unit may make a free Attack action or a free Move action.",

  "Quick Thinking":
    "As a Card action or a Free Card action, this unit gains 1 Aim token and 1 Dodge token.",

  Ready:
    "After a unit with the Ready X keyword makes a Standby action, \
it gains X Aim tokens.",

  Recharge:
    "When a unit with the Recharge X keyword makes a Recover \
action, it may flip up to X inactive Shield tokens from their \
inactive side to their active side.",

  Regenerate:
    "When a unit with the Regenerate X keyword ends its Activation, \
it rolls 1 white defense die for each Wound token it has, up to X. \
For each BLOCK or SURGE result, it removes 1 Wound token.",

  Reinforcements:
    "At the start of the End Phase of the first Round, a Unit with the \
Reinforcements keyword may make a Speed-1 Move.",

  Relentless:
    "After a unit that has the Relentless keyword makes a Move \
action during its Activation, it may make a free Attack action.",

  Reliable:
    "A unit with the Reliable X keyword gains X surge tokens at the \
start of each Activation Phase.",

  Reposition:
    "When a unit with the Reposition keyword makes a Standard \
Move, it may make a Pivot either before or after making that \
Standard Move.",

  Retinue:
    "At the start of each Activation Phase, if this unit is within 2 of \
1 or more specified allied units, this unit may gain either 1 Aim token or 1 Dodge token. \
Additionally, this unit ignores the CORE Rank requirement to provide Backup to a specified unit.",

  Ruthless:
    "When an allied CORPS Trooper unit with a faceup Order token \
starts its Activation within 2 and in LOS of a unit with the \
Ruthless keyword, that allied unit may suffer 1 Wound to make \
1 free action.",

  Scale:
    "When a unit with the Scale keyword makes a Climb, it may \
Move a vertical distance up to height 2. \
When a unit that has the Scale keyword makes a Move, it \
does not reduce its Speed for moving out of, into, or through \
difficult terrain.",

  Scout:
    "When an undeployed unit with the Scout X keyword activates, \
at the start of its Make Actions step, it may Deploy by making a \
free Speed-X Move action, ignoring difficult terrain. A unit can \
make this Move regardless of its Speed. \
The Scout X keyword is cumulative but cannot exceed 3. If a \
unit would ever have Scout X exceeding Scout 3, it has Scout \
3 instead.",

  "Scouting Party":
    "During Setup, each unit with the Scouting Party keyword \
may choose up to X allied Trooper units that do not have the \
Scout keyword that share the same Faction or Affiliation as \
the Scouting Party unit. Each chosen unit gains the Scout X \
keyword, where X is the Scout X value of the unit with the \
Scouting Party keyword.",

  "Secret Mission":
    "At the beginning of each Command Phase, if a unit with the \
Secret Mission keyword is completely within enemy Territory, it \
gains 1 Secret Mission token. A unit may only ever gain 1 Secret \
Mission token per game. \n\
When scoring VP during the End Phase, if a player controls 1 \
or more units that have a Secret Mission token and are within \
enemy Territory, that player may choose to remove those unit's \
Secret Mission tokens from the game. That player scores 1 VP \
for each Secret Mission token removed in this way.",

  "Self-Destruct":
    "A unit may make a Self-Destruct X Card action only if it has \
a number of Wound tokens equal to or greater than half of its \
Wound threshold, rounding up. For each unit within 1 and in \
LOS, roll X black attack dice, completely resolving each roll before \
moving to the next unit. That unit suffers 1 Wound for each SURGE and \
CRIT result rolled, then gains 1 Suppression token for each HIT result \
rolled. After all rolls are resolved, this unit is defeated.",

  "Self-Preservation":
    "A unit with the Self-Preservation keyword cannot use the COURAGE \
of units that are not of the same Affiliation when checking \
for Panic.",

  Sentinel:
    "A unit with the Sentinel keyword can spend a Standby token \
after an enemy unit makes an attack, Move, or action within \
3, rather than within 2.",

  Sharpshooter:
    "During the Determine Cover step, a unit with the Sharpshooter \
X keyword subtracts X from the numerical value of the \
defender's Cover.\n\
For example, a unit with heavy Cover and 1 Suppression token \
that is attacked by a unit with Sharpshooter 1 has light Cover",

  Shielded:
    "A unit with the Shielded X keyword has X Shield tokens. Shield \
tokens belong to the unit and are not assigned to individual \
miniatures. If a unit gains the Shielded X keyword, it gains X \
Shield tokens. Similarly, if a unit loses the Shielded X keyword it \
loses X Shield tokens. \n\
Shield tokens are double-sided, with an active side and an \
inactive side, and always enter play with their active side faceup \
placed on the battlefield next to the unit that has those Shield \
tokens. When a unit flips an active Shield token, that Shield \
token is flipped to its inactive side and is now inactive. When a \
unit flips an inactive Shield token, that Shield token is flipped to \
its active side and is now active. \n\
While defending against a Ranged attack, a defending unit \
may flip any number of its active Shield tokens to their inactive \
side during the Modify Attack Dice step to cancel 1 hit a or 1 \
critical CRIT result for each Shield token flipped in this way.",

  "Shien Mastery":
    "When a unit with the Shien Mastery keyword uses the Deflect \
keyword, the attacker suffers 1 Wound for each SURGE result in the \
defense roll instead of any other Wounds Deflect would cause. \
Additionally, when a unit with the Shien Mastery keyword is the \
defending unit of a Ranged attack, if it does not suffer Wounds \
from that attack, it does not gain Suppression tokens during the \
Assign Suppression Token to Defender step of that attack.",

  Smoke:
    "A unit that has the Smoke X keyword can make the Smoke X \
action to place X Smoke tokens comepletely within 1 and in \
LOS of its unit leader.\n\
Smoke tokens cannot overlap any Objective, Advantage, Charge, \
or other Smoke tokens and must be placed on a flat surface. \n\n\
SMOKE TOKENS: Trooper units whose unit leader is within 1 of a Smoke token \
improve the numerical value of their Cover by 1 during the \
Determine Cover step. While a Trooper unit is attacking, if \
the attacking unit leader is within 1 of a Smoke token, the \
defending unit improves the numerical value of their Cover \
by 1. Effects that improve a unit's Cover are cumulative. A unit \
cannot be affected by the same Smoke token more than once. \
Smoke tokens are removed during the Remove Tokens step of \
the End Phase. \n\
For example, a Trooper unit whose unit leader is within 1 of \
2 Smoke tokens would improve the numerical value of its Cover \
by 2.",

  "Soresu Mastery":
    "When a unit with Soresu Mastery defends against a Ranged \
attack, it may reroll all of its defense dice during the Reroll \
Defense Dice step. Additionally, when a unit with Soresu \
Mastery is using the Guardian X keyword, it may spend 1 \
Dodge token before converting any SURGE results. If it does, it \
rerolls all its defense dice before converting SURGE results. Each die \
cannot be rerolled more than once using Soresu Mastery.",

  "Special Issue":
    "A unit with the Special Issue keyword can only be included in \
an army using the specified Battle Force",

  Speeder:
    "A unit with the Speeder X keyword can Move over or end \
its movement on terrain equal to or less than height X. \
Additionally, when a unit with the Speeder X keyword on \
notched bases makes a Move, it skips step 1 of notched \
base movement. \n\
A unit with the Speeder X keyword must make a free \
compulsory Move action at the start or end of its Make \
Actions step. \n\
If a unit with the Speeder X keyword makes more than 1 \
non-compulsory Move action during its Activation, it may not \
claim Asset tokens that Activation. Additionally, a unit with the \
Speeder X keyword that has claimed an Asset token can make \
only 1 non-compulsory Move action during its Activation. \n\n\
COMPULSORY MOVE: A compulsory Move is a free Move action. To make a \
compulsory Move, the unit makes a full Move at its Speed. If it \
cannot do so, or if a full Move would cause any part of the unit \
leader's base to be outside the battlefield, it can make a partial \
Move instead, ending its movement as far along the Movement \
Tool as possible.",

  Spotter:
    "As a Card action or a Free Card action, this unit chooses up to \
X allied units within 2. Each chosen unit gains 1 Aim token.",

  Spur: "When a unit with the Spur keyword makes a Move, it may gain \
1 Suppression token to increase its Speed by 1 during that Move \
to a maximum of 3. When a unit makes a Move, apply any \
effects that increase the unit's Speed before applying any effects \
that reduce that unit's Speed. \n\n\
For example, a unit that normally has a Speed of 1, but has 1 \
Immobilize token, can use the Spur keyword to make a Move with \
a total Speed of 1. However, a unit that normally has a Speed of \
1, but has 2 Immobilize tokens, cannot use the Spur keyword to \
make a Move because its Speed would still be 0.",

  Stationary:
    "A unit with the Stationary keyword cannot make Moves \
unless the Move is a Pivot. A unit with the Prepared Position \
and Stationary keywords must Deploy during the Deploy in \
Prepared Positions step of Setup.",

  Steady:
    "After a unit that has the Steady keyword makes a Move action \
during its Activation, it may make a free Attack action. Only \
Ranged weapons can be added to Attack Pools during this \
Attack action.",

  "Strafe Move":
    "If a unit with the Hover: Ground/Air X keyword has a base with \
side notches, the unit may make a Strafe Move as part of a Move \
action instead of moving normally. A Strafe Move is a normal \
notched base Standard Move with the following exceptions: \
• When making a full Strafe Move, instead of placing the \
Movement Tool in the front notch of the unit leader's base, \
place it in one of the side notchs. Then place the opposite \
side notch of the unit leader's base on the other end of the \
Movement Tool. \
• When making a partial Strafe Move, instead of placing the \
Movement Tool wholly in the front notch of the unit leader's \
base at the start of the Move, place the Movement Tool \
wholly in one of the side notches. When ending a partial \
Strafe Move, the miniature must be placed in such a way so \
that the line of the two side notches on its base are parallel \
to the section of the Movement Tool the miniature reached \
at the farthest part of the move. \
• While making a Strafe Move, a unit reduces its Speed by 1 to \
a minimum of 1.",

  Strategize:
    "As a Card action or a Free Card action, this unit gains 1 \
Suppression token. Then this unit chooses up to X allied units \
within 2. Each chosen unit gains 1 Aim token and 1 Dodge token.",

  Swarm:
    "When this unit attacks an enemy unit that is within another \
allied Flying Vehicle unit's front arc, upgrade 2 of this unit's attack dice.",

  Swashbuckler:
    "When a unit with the Swashbuckler keyword spends 1 or more \
Aim tokens during an Attack action, after the effect is resolved, \
it gains 1 Dodge token.",

  Tactical:
    "When a unit with the Tactical X keyword makes a Standard \
Move as part of an action or free action, after the effect is \
resolved, it gains X Aim tokens.",

  "Take Cover":
    "As a Card action or a Free Card action, this unit chooses up to \
X allied units within 2. Each chosen unit gains 1 Dodge token.",

  Target:
    "After a unit with the Target X keyword is issued an Order, it \
gains X Aim tokens.",

  Teamwork:
    "While a unit with the Teamwork keyword is within 2 of an \
allied unit that has the unit name specified by the Teamwork \
keyword, if either unit gains 1 or more Aim tokens or 1 or more \
Dodge tokens, the other unit gains 1 token of the same type.",

  Tempted:
    "If an allied unit is defeated by an enemy attack and the attacking \
unit is within 3 of a unit with the Tempted keyword, after \
the attack is resolved, that unit with the Tempted keyword \
may make a free Attack action or a Speed-2 Move ignoring \
difficult terrain. A unit may use the Tempted keyword only once \
each Round.",

  "This is the Way":
    "When an allied unit with the This is the Way keyword is issued an Order, \
choose up to X other allied Children of the Watch units within 2 of that unit. \
Each chosen unit performs the Action listed by the unit that was issued the order's \
This is the Way keyword as a free action",

  Tough:
    "A miniature with Tough can be assigned Wounds even \
if it is the unit leader or does not have the most Wound tokens in the unit.",

  Transport:
    "During Setup, a unit with the Transport keyword may choose \
an allied CORPS Trooper or SPECIAL FORCES Trooper unit to transport. During \
the first Round's Issue Orders step, a unit with the Transport \
keyword may issue an Order to the chosen unit. If the chosen \
unit is undeployed when the unit with the Transport keyword \
Deploys, after the effect is resolved, the chosen unit Deploys by \
making a Speed-1 Move. Measure the start of this Move with \
both prongs of one side of the Movement Tool touching the \
base of the unit with the Transport keyword. When the chosen \
unit Deploys in this way, the unit leader of that unit measures \
the vertical distance changed during that Move starting from \
the unit with the Transport keyword.",

  "Uncanny Luck":
    "When this unit defends, it may reroll up to X defense dice \
during the Reroll Defense Dice step.",

  Unconcerned:
    "A unit with the Unconcerned keyword cannot benefit \
from Cover, and miniatures in the unit cannot be Repaired \
or Restored.",

  Unhindered:
    "When a unit that has the Unhindered keyword makes a Move, \
it does not reduce its Speed for moving out of, into, or through \
difficult terrain.",

  Unstoppable:
    "This unit is eligible to activate during the Activation Phase \
while it has 1 or fewer Order tokens. This unit may never have \
more than 1 faceup Order token. While this unit is not defeated, \
when its controlling player is creating their Order Pool, they \
add an additional Order token corresponding to this unit’s \
Rank to their Order Pool. \
During the Command Phase, when counting undefeated \
units during the Create the Pass Pool step, this unit counts as \
two units.",

  "Vaapad Mastery":
    "When a unit with the Vaapad Mastery keyword attacks, before \
rolling dice, it adds 1 white attack die to the pool for each Wound \
token it has, to a maximum of 3. When a unit with the Vaapad Mastery \
keyword defends, beforerolling dice it adds 1 white defense die \
to the pool for each Wound token it has, to a maximum of 3.",

  Vicious:
    "When this unit makes an attack, during the Form Attack Pool \
step, choose 1 of its Attack Pools. For each Suppression token \
the unit defending against that Attack Pool has, this unit may \
upgrade X attack dice in that Attack Pool.",

  "Victory or Death":
    "When an allied unit with the Victory or Death keyword suffers \
1 or more Wounds from an enemy attack, after the attack is resolved, \
the allied unit may gain 1 Suppression token. If it does, it may \
gain 1 Aim token or 1 Dodge token.",

  "We Fight for Our Family":
    "When a unit with the We Fight for Our Family keyword makes \
an attack action, after the effect is resolved, choose another allied unit \
with the We Fight for Our family keyword within 2, if able. \
The chosen unit gains 1 Dodge token.",

  "We're Not Regs":
    "A unit with the We're Not Regs keyword cannot spend Green \
tokens on other Clone Trooper units, and other Clone Trooper \
units cannot spend this unit's Green tokens. Additionally, this \
unit cannot benefit from Backup.",

  "Weak Point":
    "While a unit with the Weak Point X: Front/Rear/Sides keyword \
defends, if the attacking unit's unit leader is at least partially \
inside the specified firing arc of the defending unit, the Attack \
Pool gains the Impact X keyword where X is equal to the value \
of Weak Point X. \n\
While a unit with the Weak Point X keyword defends against a \
Ranged attack made by an area weapon, treat the Charge token \
or Advantage token as the attacking unit leader.",

  "Weighed Down":
    "A unit with the Weighed Down keyword cannot use the Jump \
keyword while it is holding 1 or more Objective tokens.",

  "Wheel Mode":
    "At the start of its Activation, a unit with the Wheel Mode \
keyword can increase its Speed to 3 until the end of that \
Activation. If it does, until the end of the Round, it loses the \
Unconcerned keyword, gains the AI: Move and Cover 2 keywords, \
and cannot make attacks or flip its active Shield tokens. \
To indicate that a unit of Droidekas is using the Wheel Mode \
keyword, a player may replace their standing Droideka \
miniatures with ball-form Droideka miniatures, or simply mark \
the unit with a Wheel Mode token until the end of the Round. \
Players should use the ball-form Droideka miniatures only \
when the unit uses the Wheel Mode keyword and only for the \
duration of that Round. At the end of the Round, any ball- \
form Droideka miniatures should be replaced with standing \
Droideka miniatures.",

  Wingman:
    "Once per Turn, when this unit gains an Aim token or a Dodge \
token, choose an allied unit with the unit name or unit type \
specified by this unit’s Wingman keyword. The chosen unit \
gains a token of the corresponding type. A unit cannot use \
Wingman on a token it gains due to this keyword.",

  Wound:
    "The first time a unit with the Wound X keyword enters play, \
that unit suffers X Wounds.",

  "X Keywords":
    "Some keywords have a numerical value, presented as “X” in the Keyword Glossary. \
These keywords stack“X” in the Keyword Glossary. These keywords stack“X” in the Keyword Glossary. \
These keywords stack with themselves and can be any type of keyword. If a unit gains multiple \
instances of a unit keyword with a numerical value, add those values together. If a unit adds \
multiple instances of a weapon keyword with a numerical value to an Attack Pool, add those values together.",

  // Weapon keywords

  "Anti-Material":
    "When this keyword is in an Attack Pool, if the unit defending \
from that Attack Pool is a Vehicle unit, upgrade X attack dice in \
the Attack Pool.",

  "Anti-Personnel":
    "When this keyword is in an Attack Pool, if the unit defending \
from that Attack Pool is a Trooper unit, upgrade X attack dice in \
the Attack Pool.",

  "Area Weapon":
    "A weapon with a yellow Range icon is an area weapon. When \
using an area weapon, make a separate attack against each unit, \
allied and enemy, that is in LOS and within the Range indicated \
by the number on the Range icon, even if that unit is Engaged. \
Attacks made by area weapons are always Ranged attacks. \
Area weapons can never be in an Attack Pool made by a unit \
and must always be the only weapon in an Attack Pool.",

  Arm: "A unit that is equipped with a card that has the Arm X: Charge \
Token Type keyword can make the Arm X action. When a unit \
makes the Arm X action, the unit places X Charge (Advantage) tokens of \
the specified type and matching its controlling player's color \
completely within 1 and LOS of its unit leader. \n\
Charge tokens cannot overlap any Objective, Advantage, or \
other Charge tokens and must be placed on a flat surface \
completely flush with that surface.",

  Assault:
    "When a weapon with the Assault X keyword is added to an \
Attack Pool, if the defending unit is within range 1 of the attacking \
unit's unit leader, you may upgrade X of that weapon's attack dice",

  Bomb: "A unit cannot add a weapon that has the Bomb keyword to an \
Attack Pool and make a free attack with the Strafe X keyword \
during the same Activation.",

  Beam: "If a weapon with the Beam X keyword is in a unit's Attack \
Pool during the Declare Additional Defender step, that unit \
may declare up to X additional attacks, forming Attack Pools \
using only the weapon with the Beam X keyword, even though \
the weapon has already been added to an Attack Pool. These \
additional attacks do not generate further attacks. \n\
Each additional attack must be against a different defending \
unit that is within 1 of the last defending unit declared. \
These additional attacks must be in LOS of the attacking \
unit but do not have to be within the maximum Range of the \
weapon with the Beam X keyword.\n\
Units may not use the Beam X and Gunslinger keywords during \
the same attack.",

  Blast:
    "A defending unit cannot use light or heavy Cover during the \
Apply Dodge and Cover step to cancel hit a results produced by \
an Attack Pool that contains the Blast keyword.",

  Concussive:
    "When a unit defends against an Attack Pool that contains one \
or more weapons with the Concussive keyword, if the defending \
unit has Cover at the start of the Roll Cover Pool step, add 1 HIT \
to the attack roll.",

  Critical:
    "When a unit attacks, if the Critical X keyword is in the Attack \
Pool, during the Convert Surges step it may convert up to X SURGE \
results to CRIT results.",

  Cumbersome:
    "When a unit adds a weapon with the Cumbersome keyword to \
an Attack Pool, it downgrades each of that weapon's attack dice \
if that unit has made any Moves during the same Activation.",

  Detonate:
    "After a unit attacks, Moves, or makes an action, each unit that \
has a weapon with the Detonate X keyword may Detonate up \
to X allied Charge (Advantage) tokens of the specified type. If a token would \
detonate, that token detonates before any other abilities or \
effects that occur after a unit Moves or makes an action, with \
the exception of spending a Standby token which can be spent \
by a unit before the token detonates. If both players have units \
that could detonate Charge tokens, the player that does not \
control the unit that just made the attack, Move, or action may \
use their unit's Detonate X keyword first. \n\
When a token detonates, make a separate attack against each \
unit, allied and enemy, that has LOS to the token and is in \
Range of the area weapon, using the surge conversion chart and \
weapon keywords on the card for the token being detonated. The \
detonating token is considered the attacking unit when making \
attacks, meaning that it cannot spend Aim tokens or modify \
attack dice, regardless of any abilities on the unit that placed the \
token. After a token detonates, remove it from the battlefield.",

  Fixed:
    "To add a weapon that has the Fixed: Front/Rear/Sides \
keyword to an Attack Pool, the defending unit must have at \
least 1 of its miniatures' bases partially inside the specified firing \
arc of the attacking miniature.",

  "High Velocity":
    "A unit that defends against an attack that only has weapons with \
High Velocity in its Attack Pool cannot spend Dodge tokens \
during the Apply Dodge and Cover step.",

  Immobilize:
    "A unit that suffers 1 or more Wounds from an attack that has \
Immobilize X in the Attack Pool gains X Immobilize tokens. \n\
When a unit makes a Move, its Speed is reduced by 1 for each \
Immobilize token it has. After modifiers, if a unit is Speed \
is 0 it cannot make Moves of any kind. At the end of a unit's \
Activation, it removes any Immobilize tokens that it has. \n\
When a unit makes a Move, apply any effects that increase the \
unit's Speed before applying any effects that reduce its Speed.",

  "Immune: Deflect":
    "When a unit attacks with an Attack Pool that has Immune: \
Deflect, it cannot suffer Wounds from the Deflect keyword.",

  Impact:
    "When a unit attacks, if its Attack Pool has the Impact X \
keyword and the defending unit has the Armor X keyword, \
the attacking unit can modify up to X HIT results to CRIT results \
during the Modify Attack Dice step.",

  Ion: "When a Vehicle or Droid Trooper unit suffers 1 or more \
Wounds from an attack that has the Ion X keyword in the \
Attack Pool, after the attack is resolved, it gains X Ion tokens. \n\
When a unit starts its Activation with 1 or more Ion tokens, \
roll 1 white defense die for each Ion token it has. If any Blank \
results are rolled, that unit makes 1 fewer action during that \
Activation. At the end of a unit's Activation, it removes any Ion \
tokens that it has. \n\
If an Attack Pool includes the Ion X keyword, at the start of \
the Modify Attack Dice step, before resolving other effects the \
defending unit must flip up to X active Shield tokens, if able, for \
each HIT or CRIT result in the attack roll, to a maximum of X \
tokens flipped.",

  Lethal:
    "When a unit makes an attack with an Attack Pool that has \
Lethal X, it can spend up to X Aim tokens during the Modify \
Attack Dice step. If it does, the Attack Pool gains Pierce 1 for \
each Aim token spent. The attacking unit may not reroll dice \
with any Aim tokens spent in this way.",

  "Long Shot":
    "When a unit with 1 or mroe weapons that has the Long Shot keyword \
makes an attack, before choosing an enemy unit to attack \
during the Declare Defender step, it may spend 1 Aim token to \
increase the maximum Range of each weapon with the Long Shot keyword \
by 1 until the end of that attack sequence. The attacking unit may not reroll dice \
with any Aim tokens spent in this way. Only 1 Aim token may \
be spent in this way per attack sequence.",

  Overrun:
    "When this unit makes a Move action, if its Speed is greater than \
1 and if it is not a Flying Vehicle, it may reduce its Speed by 1 \
for that Move action. If it does, after the movement is resolved, \
choose an enemy non-Flying Vehicle unit within 1/2 and within \
a vertical distance equal to the height of the moving unit’s \
Silhouette. Then this unit makes an attack against the chosen \
unit. During the attack, this unit may only add 1 weapon to the \
attack pool and that weapon must have the Overrun X keyword. \
When this unit ends its Cruising Move, if it has a weapon with \
the Overrun X keyword and if it is a Flying Vehicle, choose an \
enemy non-Flying Vehicle unit within 1/2 of it. This unit makes \
an attack against the chosen unit. During this attack, this unit \
may only add 1 weapon to the Attack Pool and that weapon \
must have the Overrun X keyword. \
A unit may use the Overrun X keyword a maximum of X times \
during its Activation, and only once per Move action.",

  Overwhelm:
    "When a unit attacks with an Attack Pool that has 1 or more \
weapons with the Overwhelm keyword, if it spends at least 1 \
Aim token during the Reroll Dice step, the defending unit gains \
1 Suppression token during the Assign Suppression Token to Defender step.",

  Pierce:
    "When a unit attacks with an Attack Pool that has Pierce X \
keyword it may cancel up to X BLOCK results during the Modify \
Defense Dice step.\n\
The Pierce X keyword can be used to cancel BLOCK results on \
defense dice rolled by a unit using the Guardian X keyword. \
When doing so, treat canceled BLOCK results as Blank results. After \
using the Pierce X keyword in this way, any unused Pierce \
X value can still be used to cancel BLOCK results rolled by the \
defending unit. \n\
For example, a unit with Pierce 3 attacks an enemy unit, and \
another enemy unit uses Guardian 2 to cancel 2 a results. After \
converting defense SURGE results, the unit using Guardian has rolled \
2 BLOCK results. The attacking unit uses Pierce to cancel the 2 BLOCK \
results and the unit using Guardian suffers 2 Wounds. \n\
Now the defending unit rolls defense dice and the attacking unit \
may cancel 1 more BLOCK result rolled by the defending unit since \
only 2 of its original Pierce 3 have been used so far.",

  Poison:
    "A non-Droid Trooper Trooper unit that suffers 1 or more \
Wounds caused by an Attack Pool that has the Poison X \
keyword gains X Poison tokens. \n\
When a unit with 1 or more Poison tokens ends its Activation, \
it suffers 1 Wound for each Poison token it has, then removes all \
of its Poison tokens.",

  Primitive:
    "When a unit attacks, if its Attack Pool has the Primitive \
keyword and the defending unit has the Armor X keyword, \
after resolving any instances of the Impact X keyword during \
the Modify Attack Dice step, the attacking unit must modify all \
CRIT results to HIT results.",

  Ram: "While a unit makes an attack with an Attack Pool that has \
the Ram X keyword, during the Modify Attack Dice step, it \
may change X results to CRIT results if it meets either of the \
following conditions: \n\
• The unit leader has a notched base and the unit made at \
least 1 full Standard Move at its Speed during the same \
Activation as an attack using Ram X. \n\
• The unit leader has an unnotched base and the unit made at \
least 1 Move during the same Activation as an attack using \
Ram X.",

  Scatter:
    "When a unit attacks a small based Trooper unit with an Attack \
Pool that has the Scatter keyword, after the attack is resolved, \
it may place any of the non-unit leader miniatures in the \
defending unit in Cohesion.",

  "Sniper Team":
    "When a unit makes an attack during its Activation and \
a weapon with the Sniper Team keyword is the only weapon in an Attack Pool, \
if the attacking unit has not made a Move during its Activation \
and if each miniature in the attacking unit has LOS to \
1 or more miniatures in the defending unit, upgrade each of that weapon’s \
attack dice. If you do, after the Convert Attack Surges step, you may cancel \
all the attack dice in the Attack Pool and skip to the Assign Suppression Token \
to Defender step. If 1 or more Crit results were cancelled in this way, \
the defending unit suffers 1 Wound",

  Spray:
    "When a miniature adds a weapon that has the Spray keyword \
to an Attack Pool, that weapon adds its dice a number of times \
equal to the number of miniatures in the defending unit that are \
in LOS of the miniature using that weapon. \n\
For example, if an AT-RT with a flamethrower attacks a unit of \
3 Death Troopers, since the flamethrower has the Spray keyword \
and an attack value of 2 black die, the flamethrower contributes \
6 black attack dice to the Attack Pool.",

  Strafe:
    "After a unit that has 1 or more weapons that have the Strafe \
X keyword makes a Cruising Move, it may make a free attack \
using only those weapons. During this attack, downgrade X red \
attack dice in the Attack Pool",

  Suppressive:
    "When a unit defends against an Attack Pool that has \
Suppressive, it gains 1 additional Suppression token during the \
Assign Suppression Token to Defender step.",

  "Tow Cable":
    "After a Vehicle suffers 1 or more Wounds from an attack that \
has Tow Cable in the Attack Pool, the attacking player makes a \
Pivot with that Vehicle, then it gains 1 Immobilize token.",

  Versatile:
    "Units can make Ranged attacks with a weapon that has the \
Versatile keyword even when they are Engaged. A weapon \
with the Versatile keyword that is both a Ranged weapon and a \
Melee weapon can be used to make either a Ranged attack or a \
Melee attack.",

  // Upgrades/CCs
  "Bane Tokens":
    "Cad Bane has a set of 3 unique Bane tokens that he can place \
on the battlefield. Bane tokens are double-sided, with a uniform \
back and 3 different images on the front, each linked to a \
unique effect. \n\
Bane tokens must be placed facedown on the battlefield and \
cannot overlap Objective or Advantage tokens. Bane tokens \
are enemy effects. Each player may only have 1 copy of each \
different Bane token on the battlefield at the same time. \n\
When an enemy miniature Moves, Deploys, or is placed within \
1 of an enemy Bane token, if that miniature has LOS to \
the token, that Bane token is revealed. Miniatures can Move \
through but not overlap Bane tokens. When a Bane token is \
revealed, it has 1 of the following effects (Here I Am, Smoke and Mirrors, Kablamo!):",

  Cycle:
    "At the end of a unit's Activation, ready each of its exhausted \
Upgrade Cards with the Cycle keyword that was not used \
during that Activation. Only using the weapon, keywords, or \
other card text on the card counts as using that Upgrade Card.",

  Divulge:
    "Some Command Cards have the Divulge keyword. Command \
Cards that contain the Divulge keyword are divided by a \
horizontal line, which serves to visually separate the Divulge \
keyword effect from the normal Command Card effect. Some \
Divulge cards have multiple options, in this case the player must \
pick 1. These cards can be revealed at the start of the phase or \
step indicated by the Divulge keyword. If a card is revealed in \
this manner, resolve the text that follows the Divulge keyword. \n\
A card that is revealed in this way is not played and is returned \
to that player's Command Hand at the end of the step in which \
it was Divulged. If a card with the Permanent keyword is Divulged, \
it does not return to a player's Command Hand and it remains in play. \
Divulge as many Command Cards as they wish. If both players have \
Command Cards that are Divulged at the same time, the blue player \
can reveal their Command Card first. If this opportunity is declined, \
that card can no longer be Divulged.",

  "Graffitti Tokens":
    "A Graffiti (Advantage) token represents a striking image or symbol painted \
onto the terrain of the battlefield. Graffiti tokens affect a unit's \
morale. Graffiti tokens have 2 sides. Players should place the \
Graffiti token flat on a surface so that the side that corresponds \
to their player color is faceup. \n\
During a unit's Rally step, it may roll 1 additional die if it has \
LOS to and is within 2 of an allied Graffiti token. If it has LOS \
and is within 2 of an enemy Graffiti token, it must roll 1 fewer \
die, to a minumum of 1. \n\
Graffiti tokens remain in play until the end of the game. Units may \
Move through and end a movement overlapping Graffiti tokens.",

  "Here I Am":
    "If Cad Bane is not on the battlefield and is not \
defeated, his Here I Am token is replaced by his miniature. \
Then, Cad Bane issues himself an Order. \n\
• If Cad Bane is on the battlefield, his Here I Am token is \
replaced by his miniature. Any tokens assigned to Cad Bane \
remain assigned to him. \n\
• If Cad Bane is defeated, the token is removed. \n\
• At the start of each Round, starting with the blue player, a \
player may reveal an allied Here I Am token and resolve it.",

  "Kablamo!":
    "The token detonates using the weapon profile on \
Cad Bane's I Make the Rules Now Command Card, then the \
token is removed.",

  Leader:
    "A miniature with the Leader keyword is treated as a unit's unit \
leader for all rules purposes. \n\
If a miniature with the Leader keyword and a Wound threshold \
of 2 or more is defeated while in a unit with a Wound threshold \
of 1, replace 1 of the remaining miniatures in that unit as \
normal, then assign the miniature with the Leader keyword 1 \
Wound token. \n\
Each unit may only equip 1 upgrade card with the \
Leader keyword.",

  Noncombatant:
    "A miniature with the Noncombatant keyword cannot add \
any weapons to Attack Pools, and any Wounds suffered \
must be assigned to non-unit leader miniatures without \
the Noncombatant keyword, if able. If a miniature with the \
Noncombatant keyword already has 1 or more Wound tokens, \
it must be assigned Wounds before miniatures that do not have \
Wound tokens. If the unit leader miniature in a unit with the \
Noncombatant keyword is defeated, a Noncombatant miniature \
cannot be replaced by a new unit leader miniature unless there \
are no other miniatures without the Noncombatant keyword.",

  Permanent:
    "Some Command Cards have the Permanent keyword. Unlike \
ordinary Command Cards, these cards are not discarded from \
play during the End Phase and their effects persist as long as \
they are in play.",

  Reconfigure:
    "When a unit equipped with an Upgrade Card that has the \
Reconfigure keyword makes a Recover action, that unit's \
controlling player may flip that Upgrade Card to a different side \
in addition to any other effects of that Recover action. \
If an Upgrade Card has the exhaust icon, using the Reconfigure \
ability does not cause that Upgrade Card to be exhausted.",

  Repair:
    "When a unit uses the Repair X: Capacity Y Card or Free Card \
action, choose an allied Droid Trooper or Vehicle unit within \
1 and LOS and place 1 Wound token on the card that has \
the Repair X: Capacity Y keyword. Remove a total of up to X \
Wound, Ion, and/or Vehicle Damage tokens from the chosen \
unit or Restore up to X miniatures to that unit. This ability \
cannot be used if the card that has the Repair X: Capacity \
Y keyword has a number of Wound tokens on it equal to or \
exceeding Y. \
Wound tokens on cards are not considered to be on units and \
do not count toward a unit's Wound Threshold, nor can they be \
removed by abilities that remove Wound tokens from units. \
A unit that has multiple Repair X: Capacity Y actions treats \
each keyword as a separate action, and can use each action \
once during its Activation, even if the unit has access to mutiple \
identical actions from different sources.",

  Restore:
    "Some abilities, such as the Treat and Repair keywords or certain \
card effects, allow a player to Restore miniatures to allied units. \
To Restore a miniature to a unit, that unit must have had 1 or \
more miniatures defeated that Round. Choose a miniature \
that was defeated during the current Round and place that \
miniature on the battlefield in Cohesion with its unit leader. \
Then, give that miniature a number of Wound tokens equal to 1 \
less than the Wound threshold indicated on its Upgrade Card or \
Unit Card.",

  Sidearm:
    "If an upgrade has the Sidearm: Melee keyword, the miniature \
added by that upgrade or that has that upgrade equipped \
cannot add any Melee weapons to Attack Pools other than any \
Melee weapons on the Upgrade Card with the Sidearm: Melee \
keyword. \n\
If an upgrade has the Sidearm: Ranged keyword, the miniature \
added by that upgrade or that has that upgrade equipped \
cannot add any Ranged weapons to Attack Pools other than \
any Ranged weapons on the Upgrade Card with the Sidearm: \
Ranged keyword.",

  Small:
    "A unit that has 1 or more Counterpart miniatures with the \
Small keyword cannot be targeted with attacks if the attacking \
unit leader only has LOS to the Counterpart miniature with the \
Small keyword",

  Touch:
    "A miniature with the Tough keyword can be assigned Wounds \
even if it is the unit leader or is not the miniature with the most \
Wound tokens in the unit.",

  Treat:
    "When a unit uses the Treat X: Capacity Y Card or Free Card \
action, choose an allied non-Droid Trooper Trooper unit \
within 1 and LOS and place 1 Wound token on the card that \
has the Treat X: Capacity Y keyword. Remove a total of up to X \
Wound and/or Poison tokens from the chosen unit or Restore \
up to X miniatures to that unit. This ability cannot be used if the \
card that has the Treat X: Capacity Y keyword has a number of \
Wound tokens on it equal to or exceeding Y. \n\
Wound tokens on cards are not considered to be on units and \
do not count toward a unit's Wound threshold, nor can they be \
removed by abilities that remove Wound tokens from units. \n\
A unit that has multiple Treat X: Capacity Y actions treats each \
keyword as a separate action, and can use each action once \
during its Activation, even if the unit has access to mutiple \
identical actions from different sources.",
};

export default keywords;
