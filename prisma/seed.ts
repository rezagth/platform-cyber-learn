import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const courses = [
  {
    title: "Mots de passe et gestion sécurisée (Niveau Pro)",
    slug: "mots-de-passe",
    description: "De l'entropie aux Passkeys : maîtrisez l'authentification moderne. Comprenez le hachage, le salage, et déployez des stratégies MFA robustes (FIDO2).",
    imageUrl: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Fondamentaux Cryptographiques",
        lessons: [
          {
            title: "Stockage des mots de passe : Hachage & Salage",
            content: `
# Ne stockez jamais en clair !

Comprendre comment les systèmes stockent les mots de passe est crucial pour comprendre les fuites de données.

## Le Hachage (Hashing)
Une fonction de hachage (ex: SHA-256) transforme un texte en une suite de caractères unique et irréversible.
- "password" -> \`5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8\`
- Si un pirate vole la base de données, il ne voit que les hachages.

## Le problème des Rainbow Tables
Les pirates ont des tables pré-calculées de milliards de mots de passe hachés. Si vous utilisez SHA-256 sans sel, votre mot de passe est trouvé instantanément.

## La solution : Le Salage (Salting)
On ajoute une chaîne aléatoire (le sel) au mot de passe avant de le hacher.
- Hachage("password" + "Xy9#") -> Nouveau hachage unique.
- Cela rend les Rainbow Tables inutiles.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Cryptographie",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Quelle est la propriété principale d'une fonction de hachage ?",
                  options: [
                    { text: "Elle est réversible (on peut retrouver le mot de passe)", isCorrect: false },
                    { text: "Elle est irréversible (à sens unique)", isCorrect: true },
                    { text: "Elle chiffre avec une clé privée", isCorrect: false }
                  ]
                },
                {
                  text: "A quoi sert le 'Sel' (Salt) ?",
                  options: [
                    { text: "A donner du goût aux données", isCorrect: false },
                    { text: "A empêcher l'utilisation de Rainbow Tables", isCorrect: true },
                    { text: "A accélérer le calcul", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Attaques par Force Brute & Dictionnaire",
            content: `
# L'attaque est mathématique

## Brute Force
Tester toutes les combinaisons : \`aaaa\`, \`aaab\`, \`aaac\`...
- Temps pour craquer 8 lettres minuscules : **Instantanné**.
- Temps pour craquer 12 caractères (Maj+Min+Chiffres+Symboles) : **34 000 ans**.

## Attaque par Dictionnaire
Tester une liste de mots courants ("admin", "welcome", "iloveyou").
- Contre-mesure : Ne jamais utiliser de mots du dictionnaire, même avec des substitutions (ex: "P@ssw0rd" est dans tous les dictionnaires de pirates).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Attaques",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi 'Tr0ub4dor&3' est-il un mauvais mot de passe malgré sa complexité apparente ?",
                  options: [
                    { text: "Il est trop long", isCorrect: false },
                    { text: "Il utilise une structure connue (Mot + Substitutions + Chiffres)", isCorrect: true },
                    { text: "Il ne contient pas de majuscule", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Stratégies de Mots de Passe Robustes",
        lessons: [
          {
            title: "Entropie & Méthode Diceware",
            content: `
# La méthode Diceware (Passphrases)

Plutôt que de mémoriser \`Xy9#mK2$\`, mémorisez une histoire.

## Le concept
Utilisez 5 ou 6 mots choisis aléatoirement dans une liste.
Exemple : \`correct-horse-battery-staple\`
- **Entropie** : ~77 bits (Très fort).
- **Mémorisation** : Facile (visualisation mentale).

## Pourquoi c'est mieux ?
La longueur bat la complexité. Un mot de passe de 20 caractères (même uniquement des lettres) est souvent plus fort qu'un mot de passe de 8 caractères très complexe.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Passphrases",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Quel est le facteur le plus important pour la sécurité d'un mot de passe ?",
                  options: [
                    { text: "La présence de caractères spéciaux", isCorrect: false },
                    { text: "La longueur", isCorrect: true },
                    { text: "Le changer tous les mois", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Politiques de rotation (NIST)",
            content: `
# Faut-il changer son mot de passe tous les 90 jours ?

**NON.** Les recommandations du NIST (National Institute of Standards and Technology) ont changé.

## Pourquoi la rotation forcée est mauvaise
1. Les utilisateurs choisissent des mots de passe faibles (\`Winter2024\`, \`Spring2024\`).
2. Ils incrémentent juste un chiffre (\`Password1\`, \`Password2\`).
3. Ils l'écrivent sur un post-it car ça change trop souvent.

## La nouvelle norme
- Ne changez le mot de passe **que s'il y a une suspicion de compromission**.
- Privilégiez la longueur et le MFA.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Politiques",
              minScore: 100,
              xpReward: 100,
              questions: [
                {
                  text: "Selon le NIST, quand faut-il changer de mot de passe ?",
                  options: [
                    { text: "Tous les 90 jours", isCorrect: false },
                    { text: "Uniquement en cas de preuve de compromission", isCorrect: true },
                    { text: "À chaque connexion", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Gestion des Identifiants en Entreprise",
        lessons: [
          {
            title: "SSO & Fédération d'identité",
            content: `
# Single Sign-On (SSO)

En entreprise, gérer 50 comptes par employé est un cauchemar de sécurité.

## Le principe
L'utilisateur s'authentifie une seule fois auprès d'un fournisseur d'identité (IdP) comme Azure AD ou Okta.
Ensuite, il accède à toutes ses applications (Slack, Salesforce, Zoom) sans se reconnecter.

## Protocoles
- **SAML 2.0** : Le standard historique pour le web.
- **OIDC (OpenID Connect)** : Plus moderne, basé sur OAuth 2.0.

## Avantages
- **Surface d'attaque réduite** : Un seul mot de passe fort à protéger.
- **Révocation instantanée** : Si un employé part, on coupe l'accès au SSO et tout est bloqué.
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: SSO",
              minScore: 80,
              xpReward: 100,
              questions: [
                {
                  text: "Quel est l'avantage principal du SSO pour la sécurité ?",
                  options: [
                    { text: "C'est moins cher", isCorrect: false },
                    { text: "On peut révoquer tous les accès d'un coup", isCorrect: true },
                    { text: "Ça marche sans internet", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Gestionnaires de mots de passe d'équipe",
            content: `
# Partager des secrets sans risque

Comment partager le mot de passe du compte Twitter de l'entreprise ou le code root du serveur ?

## Mauvaises pratiques
- Envoyer par email ou Slack.
- Fichier Excel partagé.
- Post-it.

## Bonnes pratiques
Utiliser un gestionnaire (Bitwarden Enterprise, 1Password) avec des **coffres partagés**.
- Contrôle d'accès (RBAC) : Qui peut voir quoi.
- Logs d'audit : Qui a copié le mot de passe et quand.
- Masquage : L'utilisateur peut utiliser le mot de passe (via extension) sans jamais le voir en clair.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Partage",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Quel est le moyen sécurisé de partager un mot de passe en équipe ?",
                  options: [
                    { text: "L'envoyer en deux parties par SMS et Email", isCorrect: false },
                    { text: "Utiliser un coffre partagé dans un gestionnaire de mots de passe", isCorrect: true },
                    { text: "Le dire à l'oral", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Authentification Forte & Futur",
        lessons: [
          {
            title: "MFA Avancé : FIDO2 & WebAuthn",
            content: `
# Au-delà du code SMS

Le MFA par SMS ou TOTP (Google Auth) est "phishable". Si vous entrez le code sur un faux site, le pirate peut l'utiliser.

## FIDO2 / WebAuthn
C'est le standard de l'authentification sans mot de passe ou à second facteur incopiable.
- **Matériel** : YubiKey, Titan Key.
- **Biométrique** : Windows Hello, TouchID (Platform Authenticators).

## Pourquoi c'est incopiable ?
Le protocole vérifie cryptographiquement que vous êtes sur le **vrai domaine** (ex: google.com) avant d'envoyer la réponse. Sur \`fake-google.com\`, la clé refuse de fonctionner.
            `,
            xpReward: 250,
            quiz: {
              title: "Quiz: FIDO2",
              minScore: 90,
              xpReward: 150,
              questions: [
                {
                  text: "Quelle est la vulnérabilité du MFA par SMS ou Application (TOTP) ?",
                  options: [
                    { text: "Il coûte cher", isCorrect: false },
                    { text: "Il est vulnérable aux attaques de Phishing (Man-in-the-Middle)", isCorrect: true },
                    { text: "Il nécessite une connexion internet", isCorrect: false }
                  ]
                },
                {
                  text: "Pourquoi FIDO2 protège-t-il contre le phishing ?",
                  options: [
                    { text: "Parce qu'il vérifie cryptographiquement le nom de domaine du site", isCorrect: true },
                    { text: "Parce que la clé est en métal", isCorrect: false },
                    { text: "Parce qu'il n'y a pas de mot de passe", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Passkeys : La fin du mot de passe ?",
            content: `
# Passkeys

Apple, Google et Microsoft poussent les "Passkeys". C'est une implémentation de FIDO2 destinée au grand public.

## Comment ça marche ?
Votre téléphone (ou ordinateur) génère une paire de clés cryptographiques pour chaque site.
- **Clé privée** : Reste sécurisée dans la puce de sécurité de votre appareil.
- **Clé publique** : Envoyée au site web.

Pour vous connecter : Vous déverrouillez votre téléphone (FaceID/TouchID), et il prouve au site qu'il possède la clé privée. Plus rien à retenir, plus rien à voler sur le serveur.
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: Passkeys",
              minScore: 80,
              xpReward: 100,
              questions: [
                {
                  text: "Où est stockée la clé privée d'un Passkey ?",
                  options: [
                    { text: "Sur le serveur du site web", isCorrect: false },
                    { text: "Dans le cloud public", isCorrect: false },
                    { text: "De manière sécurisée sur votre appareil (téléphone/ordi)", isCorrect: true }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Phishing et ingénierie sociale",
    slug: "phishing",
    description: "Détectez les emails frauduleux, les faux sites web et les manipulations psychologiques utilisées par les cybercriminels.",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Comprendre le Phishing",
        lessons: [
          {
            title: "Qu'est-ce que le Phishing ?",
            content: `
# Le Phishing (Hameçonnage)

Le phishing est une technique frauduleuse destinée à leurrer l'internaute pour l'inciter à communiquer des données personnelles (comptes d'accès, mots de passe, données bancaires) en se faisant passer pour un tiers de confiance.

## Les vecteurs d'attaque
- **Email** : Le plus classique. "Votre compte va expirer", "Facture impayée".
- **SMS (Smishing)** : "Colis en attente", "Compte CPF".
- **Téléphone (Vishing)** : Faux conseiller bancaire.

## L'objectif
L'objectif est toujours le même : créer un sentiment d'urgence ou de peur pour contourner votre esprit critique.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Définitions",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est le but principal du phishing ?",
                  options: [
                    { text: "Installer un virus pour ralentir le PC", isCorrect: false },
                    { text: "Voler des informations confidentielles", isCorrect: true },
                    { text: "Faire de la publicité", isCorrect: false }
                  ]
                },
                {
                  text: "Comment appelle-t-on le phishing par SMS ?",
                  options: [
                    { text: "Vishing", isCorrect: false },
                    { text: "Smishing", isCorrect: true },
                    { text: "Phishing Mobile", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Indices visuels et techniques",
            content: `
# Détecter un email frauduleux

Les pirates s'améliorent, mais ils laissent souvent des traces.

## La Check-list de vérification

### 1. L'expéditeur
Vérifiez l'adresse email réelle, pas juste le nom affiché.
- **Faux** : \`support@paypal-security-alert.com\`
- **Vrai** : \`service@paypal.com\`

### 2. L'urgence
"Agissez sous 24h sinon votre compte sera supprimé". C'est une technique de manipulation classique. Une vraie banque ne vous menace pas par email.

### 3. Les liens
Passez votre souris sur le lien (sans cliquer). L'URL qui s'affiche en bas à gauche correspond-elle au site officiel ?
- Lien affiché : \`www.banque.com\`
- Lien réel : \`www.banque-login-secure.xyz\`
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Détection",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Que devez-vous faire avant de cliquer sur un lien dans un email ?",
                  options: [
                    { text: "Vérifier l'URL en passant la souris dessus", isCorrect: true },
                    { text: "Cliquer rapidement pour voir où ça mène", isCorrect: false },
                    { text: "Demander à un ami", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Phishing Avancé",
        lessons: [
          {
            title: "Spear Phishing & Whaling",
            content: `
# Quand l'attaque est ciblée

Le phishing de masse envoie le même email à 1 million de personnes. Le Spear Phishing vous vise **vous**.

## Spear Phishing (Harponnage)
Le pirate a fait des recherches sur vous (LinkedIn, Facebook).
- "Bonjour [Votre Nom], j'ai vu que vous étiez à la conférence [Nom Conférence]..."
- C'est beaucoup plus crédible et dangereux.

## Whaling (Chasse à la baleine)
Cible les dirigeants (PDG, DAF).
- Objectif : Faire effectuer un virement bancaire urgent ou voler des secrets industriels.
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: Ciblage",
              minScore: 80,
              xpReward: 100,
              questions: [
                {
                  text: "Qu'est-ce que le Spear Phishing ?",
                  options: [
                    { text: "Une attaque qui vise les poissons", isCorrect: false },
                    { text: "Une attaque ciblée et personnalisée", isCorrect: true },
                    { text: "Un email envoyé à tout le monde", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "BEC (Business Email Compromise)",
            content: `
# L'arnaque au président

Le pirate pirate la boîte mail d'un dirigeant ou d'un fournisseur.

## Le scénario
1. Le comptable reçoit un email du "PDG" (depuis sa vraie adresse piratée).
2. "Je suis en réunion secrète pour une acquisition. Fais un virement de 50k€ sur ce compte immédiatement."
3. Comme l'email vient du vrai compte, le comptable s'exécute.

## La parade
Toujours vérifier les demandes de virement par un **autre canal** (téléphone, face à face).
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: BEC",
              minScore: 80,
              xpReward: 100,
              questions: [
                {
                  text: "Comment vérifier une demande de virement suspecte ?",
                  options: [
                    { text: "Répondre à l'email", isCorrect: false },
                    { text: "Appeler la personne pour confirmer de vive voix", isCorrect: true },
                    { text: "Attendre le lendemain", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Prévention et Réaction",
        lessons: [
          {
            title: "Filtres et Signalement",
            content: `
# Aidez la communauté

Si vous recevez un phishing, ne le supprimez pas juste.

## Signaler
- Dans votre messagerie (Gmail/Outlook) : Bouton "Signaler comme hameçonnage".
- En France : Signal-Spam.fr ou Phishing-Initiative.fr.
- En entreprise : Transférez au service sécurité.

## Les filtres
Les filtres anti-spam bloquent 99% des attaques, mais le 1% restant suffit à faire des dégâts. Ne leur faites pas une confiance aveugle.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Réaction",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Que faire d'un email de phishing ?",
                  options: [
                    { text: "Le supprimer", isCorrect: false },
                    { text: "Le signaler pour aider les filtres à apprendre", isCorrect: true },
                    { text: "Y répondre pour insulter le pirate", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "J'ai cliqué, que faire ?",
            content: `
# Pas de panique, mais agissez vite

Si vous avez donné votre mot de passe ou vos infos bancaires :

1. **Changez votre mot de passe** immédiatement (depuis un autre appareil si possible).
2. **Activez le MFA** si ce n'est pas fait.
3. **Contactez votre banque** pour faire opposition si des données bancaires sont concernées.
4. **Prévenez le support IT** si c'est un compte pro. Mieux vaut avouer une erreur que de laisser une intrusion se propager.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Urgence",
              minScore: 90,
              xpReward: 100,
              questions: [
                {
                  text: "Quelle est la première chose à faire si vous avez donné votre mot de passe ?",
                  options: [
                    { text: "Attendre de voir s'il se passe quelque chose", isCorrect: false },
                    { text: "Le changer immédiatement", isCorrect: true },
                    { text: "Éteindre l'ordinateur", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Études de cas réels",
        lessons: [
          {
            title: "L'affaire RSA (2011)",
            content: `
# Comment pirater une entreprise de sécurité ?

En 2011, RSA Security a été piraté via un simple email de phishing envoyé aux employés.
- **L'appât** : Un fichier Excel intitulé "Plan de recrutement 2011.xls".
- **La charge** : Une faille Zero-Day dans Adobe Flash.
- **Le résultat** : Vol des clés SecurID utilisées par des millions de clients.

Cela montre que personne n'est à l'abri et que l'humain est souvent la porte d'entrée.
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: RSA",
              minScore: 70,
              xpReward: 100,
              questions: [
                {
                  text: "Quel était le vecteur d'entrée de l'attaque RSA ?",
                  options: [
                    { text: "Une clé USB", isCorrect: false },
                    { text: "Un email de phishing avec une pièce jointe piégée", isCorrect: true },
                    { text: "Un serveur mal configuré", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Le Hack de Twitter (2020)",
            content: `
# "Je double vos Bitcoins"

En juillet 2020, les comptes de Barack Obama, Elon Musk et Bill Gates ont tweeté une arnaque au Bitcoin.

## La méthode
Ce n'était pas une faille technique, mais du **Vishing** (Phishing vocal).
Des adolescents ont appelé le support technique de Twitter en se faisant passer pour des employés, et ont réussi à obtenir l'accès aux outils d'administration internes.

## La leçon
Même les entreprises de la Silicon Valley peuvent être piratées si leurs employés sont manipulés.
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: Twitter Hack",
              minScore: 70,
              xpReward: 100,
              questions: [
                {
                  text: "Quelle technique a été utilisée pour pirater Twitter en 2020 ?",
                  options: [
                    { text: "Une injection SQL", isCorrect: false },
                    { text: "Du Vishing (ingénierie sociale par téléphone) vers les employés", isCorrect: true },
                    { text: "Un virus sur le téléphone d'Elon Musk", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Wi-Fi public et réseaux sécurisés",
    slug: "wifi-securite",
    description: "Naviguez en toute sécurité, même sur les réseaux publics. Comprenez les risques du Wi-Fi gratuit et comment utiliser un VPN.",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Les dangers du Wi-Fi public",
        lessons: [
          {
            title: "Pourquoi le Wi-Fi du café est dangereux",
            content: `
# Le piège du Wi-Fi gratuit

Se connecter au Wi-Fi d'un aéroport, d'un hôtel ou d'un café est pratique, mais risqué.

## L'attaque "Man-in-the-Middle" (MitM)
Sur un réseau ouvert (sans mot de passe), les données circulent souvent en clair. Un pirate connecté au même réseau peut intercepter tout ce que vous envoyez : emails, mots de passe, numéros de carte bancaire.

## Les faux hotspots (Rogue AP)
Un pirate peut créer un réseau Wi-Fi nommé "Gare_Gratuit_WIFI". Si vous vous y connectez, tout votre trafic passe par son appareil. Il voit tout.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Risques Wi-Fi",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qu'est-ce qu'une attaque Man-in-the-Middle ?",
                  options: [
                    { text: "Un pirate coupe votre connexion internet", isCorrect: false },
                    { text: "Un pirate intercepte les données entre vous et le routeur", isCorrect: true },
                    { text: "Un virus qui se met au milieu de l'écran", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Désactiver le partage automatique",
            content: `
# Ne soyez pas trop sociable

Votre téléphone cherche constamment à se connecter aux réseaux qu'il connaît.

## Le danger
Si vous avez déjà connecté votre téléphone au Wi-Fi "Starbucks", il se reconnectera automatiquement à tout réseau nommé "Starbucks". Un pirate peut créer un faux réseau avec ce nom, et votre téléphone s'y connectera sans vous demander.

## La solution
- Désactivez le Wi-Fi quand vous ne l'utilisez pas.
- Utilisez l'option "Oublier ce réseau" pour les réseaux publics après utilisation.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Connexion Auto",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi la connexion automatique aux réseaux Wi-Fi est-elle risquée ?",
                  options: [
                    { text: "Elle use la batterie", isCorrect: false },
                    { text: "Votre téléphone peut se connecter à un faux réseau portant le même nom", isCorrect: true },
                    { text: "Elle ralentit le téléphone", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Utiliser un VPN",
        lessons: [
          {
            title: "Le VPN : Votre tunnel sécurisé",
            content: `
# Virtual Private Network

Un VPN crée un tunnel chiffré entre votre appareil et internet.

## Comment ça marche ?
1. Vous activez le VPN.
2. Vos données sont chiffrées **avant** de quitter votre ordinateur.
3. Elles traversent le réseau Wi-Fi public (le pirate ne voit que du charabia chiffré).
4. Elles arrivent au serveur VPN qui les déchiffre et les envoie vers le site web.

## Quand l'utiliser ?
- Toujours sur un Wi-Fi public.
- Pour masquer votre adresse IP.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: VPN",
              minScore: 80,
              xpReward: 60,
              questions: [
                {
                  text: "Que fait un VPN ?",
                  options: [
                    { text: "Il accélère la connexion internet", isCorrect: false },
                    { text: "Il chiffre vos données et masque votre IP", isCorrect: true },
                    { text: "Il bloque les publicités", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "HTTPS Everywhere",
            content: `
# Le chiffrement web

Même sans VPN, le HTTPS protège une partie de vos données.

## HTTP vs HTTPS
- **HTTP** : Tout est en clair.
- **HTTPS** : La connexion au site est chiffrée (cadenas vert).

## Limites
Sur un Wi-Fi public, même en HTTPS, un pirate peut voir **quel site** vous visitez (ex: banque.com), même s'il ne voit pas votre mot de passe. Le VPN cache aussi le nom du site.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: HTTPS",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Le HTTPS suffit-il à tout protéger sur un Wi-Fi public ?",
                  options: [
                    { text: "Oui, c'est inviolable", isCorrect: false },
                    { text: "Non, on peut encore voir quels sites vous visitez (DNS/SNI)", isCorrect: true },
                    { text: "Non, ça ne sert à rien", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Sécuriser son réseau domestique",
        lessons: [
          {
            title: "Configuration de la Box",
            content: `
# La sécurité commence à la maison

Votre box internet est la porte d'entrée de votre maison numérique.

## Bonnes pratiques
1. **Changer le mot de passe par défaut** du Wi-Fi et de l'interface d'administration.
2. **Utiliser WPA3** (ou WPA2 au minimum). WEP est obsolète et piratable en 2 minutes.
3. **Mises à jour** : Vérifiez que le firmware de votre routeur est à jour.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Box Internet",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Quel protocole de sécurité Wi-Fi est obsolète et dangereux ?",
                  options: [
                    { text: "WPA3", isCorrect: false },
                    { text: "WPA2", isCorrect: false },
                    { text: "WEP", isCorrect: true }
                  ]
                }
              ]
            }
          },
          {
            title: "Réseau Invité (Guest Network)",
            content: `
# Isolez vos invités

Ne donnez pas votre mot de passe Wi-Fi principal à vos invités ou pour vos objets connectés (IoT).

## Pourquoi ?
Si l'ordinateur de votre ami est infecté par un virus, il peut se propager sur votre réseau et infecter votre NAS ou vos PC.
Le réseau invité donne accès à internet, mais **isole** les appareils les uns des autres.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Réseau Invité",
              minScore: 80,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est l'avantage d'un réseau invité ?",
                  options: [
                    { text: "Il est plus rapide", isCorrect: false },
                    { text: "Il isole les appareils des invités de votre réseau principal", isCorrect: true },
                    { text: "Il ne nécessite pas de mot de passe", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Alternatives et Bonnes Pratiques",
        lessons: [
          {
            title: "4G/5G vs Wi-Fi",
            content: `
# Le partage de connexion

Si vous n'avez pas de VPN, la 4G/5G est souvent plus sûre qu'un Wi-Fi public douteux.
Les réseaux mobiles sont chiffrés et plus difficiles à intercepter pour un pirate local.

## Désactiver la connexion auto
Empêchez votre téléphone de se connecter automatiquement aux réseaux connus. Sinon, il pourrait se connecter à un faux hotspot imitant un réseau connu (ex: "FreeWifi").
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: 4G vs Wi-Fi",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "En l'absence de VPN, que privilégier pour des opérations sensibles ?",
                  options: [
                    { text: "Le Wi-Fi public de l'hôtel", isCorrect: false },
                    { text: "Le partage de connexion 4G/5G", isCorrect: true },
                    { text: "Un cybercafé", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Désactiver le Wi-Fi quand inutile",
            content: `
# Moins de surface d'attaque

Si vous n'utilisez pas le Wi-Fi, désactivez-le.

## Pourquoi ?
- **Batterie** : Vous économisez de l'énergie.
- **Sécurité** : Votre téléphone arrête de "crier" le nom des réseaux qu'il cherche (Probe Requests), ce qui peut être utilisé pour vous pister.
- **Attaques** : Vous n'êtes plus vulnérable aux attaques Wi-Fi locales.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Désactivation",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est un avantage de désactiver le Wi-Fi quand on ne l'utilise pas ?",
                  options: [
                    { text: "On capte mieux la radio", isCorrect: false },
                    { text: "On évite le pistage via les Probe Requests", isCorrect: true },
                    { text: "On ne reçoit plus de SMS", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Sécurité des appareils mobiles",
    slug: "mobile-security",
    description: "Votre smartphone contient toute votre vie. Apprenez à le sécuriser contre le vol, la perte et les applications malveillantes.",
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Verrouillage et Protection physique",
        lessons: [
          {
            title: "Sécuriser l'accès",
            content: `
# Votre téléphone est une mine d'or

Photos, emails, accès bancaires, réseaux sociaux... Perdre son téléphone déverrouillé est une catastrophe.

## Méthodes de verrouillage
1. **Code PIN / Mot de passe** : Le plus sûr si le code est long (6 chiffres min). Évitez "0000" ou "1234".
2. **Biométrie (FaceID, TouchID)** : Très pratique et sécurisé.
3. **Schéma** : Souvent facile à deviner (traces de doigts sur l'écran). À éviter.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Verrouillage",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quelle méthode de verrouillage est la moins sécurisée ?",
                  options: [
                    { text: "Code PIN à 6 chiffres", isCorrect: false },
                    { text: "Empreinte digitale", isCorrect: false },
                    { text: "Schéma simple (ex: un L)", isCorrect: true }
                  ]
                }
              ]
            }
          },
          {
            title: "Chiffrement du stockage",
            content: `
# Protéger les données au repos

Si un voleur branche votre téléphone sur un ordinateur, peut-il lire vos photos ?

## Le chiffrement complet
Sur iOS et Android modernes, le chiffrement est activé par défaut dès que vous mettez un code PIN.
Sans le code, les données sur la puce mémoire sont illisibles (brouillées).

## Attention aux cartes SD
Si vous avez une carte SD dans votre Android, vérifiez qu'elle est aussi chiffrée. Sinon, il suffit de la retirer pour lire son contenu.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Chiffrement",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quand le chiffrement du téléphone est-il actif ?",
                  options: [
                    { text: "Uniquement quand il est éteint", isCorrect: false },
                    { text: "Dès que vous définissez un code de verrouillage", isCorrect: true },
                    { text: "Il faut payer une option", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Applications et Permissions",
        lessons: [
          {
            title: "Gérer les permissions",
            content: `
# Pourquoi cette app veut mon micro ?

Les applications demandent souvent plus de droits qu'elles n'en ont besoin.

## Le principe de moindre privilège
N'accordez que les permissions strictement nécessaires.
- Une app de lampe torche a-t-elle besoin de vos contacts ? **Non**.
- Un jeu a-t-il besoin de votre position GPS ? **Probablement non**.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Apps",
              minScore: 80,
              xpReward: 60,
              questions: [
                {
                  text: "Une application de calculatrice demande l'accès à vos contacts. Que faites-vous ?",
                  options: [
                    { text: "J'accepte, c'est sûrement pour partager des calculs", isCorrect: false },
                    { text: "Je refuse et je désinstalle l'app, c'est suspect", isCorrect: true },
                    { text: "J'accepte mais je n'utilise pas l'app", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Stores officiels vs APK",
            content: `
# Où télécharger ses apps ?

## App Store & Google Play
Ces magasins vérifient (plus ou moins bien) les applications avant de les publier. C'est le moyen le plus sûr.

## Sideloading (APK)
Installer une application depuis un site web (fichier .apk sur Android) contourne les sécurités.
C'est le moyen n°1 d'attraper un virus sur mobile (ex: version "gratuite" d'un jeu payant).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Téléchargement",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est le risque d'installer un fichier APK trouvé sur internet ?",
                  options: [
                    { text: "Il peut contenir un virus car il n'a pas été vérifié par Google", isCorrect: true },
                    { text: "Il prend plus de place", isCorrect: false },
                    { text: "Il est en noir et blanc", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Menaces Mobiles",
        lessons: [
          {
            title: "Smishing et QR Codes",
            content: `
# Le danger est dans la poche

## Smishing (SMS Phishing)
Les SMS sont un vecteur d'attaque très efficace car on a tendance à leur faire confiance.
"Votre colis est bloqué", "Renouvelez votre carte vitale". Ne cliquez jamais sur les liens dans les SMS inattendus.

## Quishing (QR Code Phishing)
Scanner un QR Code dans la rue ou sur une table de restaurant peut vous mener vers un site malveillant. Vérifiez toujours l'URL après le scan.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Smishing",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Qu'est-ce que le Quishing ?",
                  options: [
                    { text: "Une technique de pêche", isCorrect: false },
                    { text: "Du phishing via des QR Codes malveillants", isCorrect: true },
                    { text: "Une application de quiz", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Spyware et Pegasus",
            content: `
# L'espionnage avancé

Des logiciels comme Pegasus peuvent infecter un téléphone sans même que l'utilisateur ne clique (Zero-Click exploit).
Ils peuvent tout voir : messages chiffrés (Signal/WhatsApp), caméra, micro, GPS.

## Comment se protéger ?
Pour le grand public, la meilleure défense est de **redémarrer son téléphone régulièrement** (tous les jours) et de faire les **mises à jour** immédiatement.
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: Spyware",
              minScore: 80,
              xpReward: 100,
              questions: [
                {
                  text: "Quelle action simple perturbe le fonctionnement de nombreux spywares mobiles ?",
                  options: [
                    { text: "Mettre le téléphone au frigo", isCorrect: false },
                    { text: "Redémarrer le téléphone régulièrement", isCorrect: true },
                    { text: "Changer de coque", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Hygiène Mobile Avancée",
        lessons: [
          {
            title: "Sauvegardes et Localisation",
            content: `
# En cas de perte ou de vol

## Localiser mon appareil
Activez "Localiser" (iOS) ou "Find My Device" (Android). Cela permet de :
- Voir où est le téléphone.
- Le faire sonner.
- **L'effacer à distance** (Remote Wipe) si vous ne pouvez pas le récupérer.

## Sauvegardes Cloud
Activez la sauvegarde automatique (iCloud/Google Drive). Si vous devez effacer votre téléphone à distance, vous ne perdrez pas vos photos et contacts.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Perte",
              minScore: 80,
              xpReward: 50,
              questions: [
                {
                  text: "Si on vous vole votre téléphone et que vous ne pouvez pas le récupérer, que devez-vous faire ?",
                  options: [
                    { text: "Pleurer", isCorrect: false },
                    { text: "L'effacer à distance via la fonction de localisation", isCorrect: true },
                    { text: "Envoyer un SMS au voleur", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Effacement sécurisé avant revente",
            content: `
# Ne vendez pas vos données

Avant de vendre ou donner votre vieux téléphone, assurez-vous qu'il est vide.

## Réinitialisation d'usine (Factory Reset)
C'est l'option obligatoire. Elle efface tout et remet le téléphone à zéro.
Attention : Déconnectez vos comptes (iCloud / Google) **avant** de réinitialiser, sinon le téléphone sera bloqué par la sécurité antivol (FRP) et le nouvel acheteur ne pourra pas l'utiliser.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Revente",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Que faire avant de vendre son téléphone ?",
                  options: [
                    { text: "Supprimer les photos une par une", isCorrect: false },
                    { text: "Faire une réinitialisation d'usine (Factory Reset)", isCorrect: true },
                    { text: "Le nettoyer avec un chiffon", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Mises à jour et patch management",
    slug: "updates",
    description: "Pourquoi et comment garder vos logiciels à jour pour éviter les failles de sécurité critiques.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. L'importance des mises à jour",
        lessons: [
          {
            title: "Une mise à jour n'est pas qu'esthétique",
            content: `
# Patch Tuesday

Les éditeurs (Microsoft, Apple, Google) publient régulièrement des mises à jour. Elles apportent de nouvelles fonctionnalités, mais surtout des **correctifs de sécurité**.

## La faille "Zero-Day"
C'est une faille connue des pirates mais pas encore corrigée par l'éditeur. Dès que le correctif sort, c'est une course contre la montre.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Updates",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qu'est-ce qu'un correctif de sécurité (patch) ?",
                  options: [
                    { text: "Un nouveau design pour l'application", isCorrect: false },
                    { text: "Un code qui répare une faille de sécurité", isCorrect: true },
                    { text: "Un virus caché", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Mises à jour firmware (BIOS/UEFI)",
            content: `
# Au cœur de la machine

On pense souvent à mettre à jour Windows, mais on oublie le matériel.

## Le Firmware
C'est le logiciel intégré dans votre carte mère, votre disque dur ou votre carte graphique.
Des failles critiques peuvent s'y cacher.
Les mises à jour de BIOS/UEFI sont cruciales pour la stabilité et la sécurité.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Firmware",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qu'est-ce que le firmware ?",
                  options: [
                    { text: "Un logiciel antivirus", isCorrect: false },
                    { text: "Le logiciel de bas niveau intégré au matériel", isCorrect: true },
                    { text: "Une marque d'ordinateur", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Gestion des vulnérabilités",
        lessons: [
          {
            title: "CVE et CVSS",
            content: `
# Le langage des failles

Comment savoir si une faille est grave ?

## CVE (Common Vulnerabilities and Exposures)
C'est l'identifiant unique d'une faille. Ex: CVE-2021-44228 (Log4Shell).

## CVSS (Common Vulnerability Scoring System)
C'est une note de 0 à 10 qui indique la sévérité.
- **0.0 - 3.9** : Faible
- **4.0 - 6.9** : Moyen
- **7.0 - 8.9** : Élevé
- **9.0 - 10.0** : Critique (À corriger immédiatement !)
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: CVSS",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Que signifie un score CVSS de 9.8 ?",
                  options: [
                    { text: "La faille est négligeable", isCorrect: false },
                    { text: "La faille est critique et doit être corrigée d'urgence", isCorrect: true },
                    { text: "Le logiciel est sécurisé à 98%", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Exploits et Payloads",
            content: `
# De la faille à l'attaque

## L'Exploit
C'est le bout de code qui profite de la faille pour entrer. C'est la clé qui ouvre la porte verrouillée.

## Le Payload (Charge utile)
C'est ce que le pirate fait une fois entré.
- Installer un ransomware.
- Voler des mots de passe.
- Transformer l'ordinateur en zombie (Botnet).
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Exploit",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qu'est-ce qu'un Payload ?",
                  options: [
                    { text: "Le prix à payer pour le logiciel", isCorrect: false },
                    { text: "L'action malveillante exécutée après l'exploitation de la faille", isCorrect: true },
                    { text: "Un type de câble", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Automatisation et Stratégies",
        lessons: [
          {
            title: "Ne réfléchissez plus : Automatisez",
            content: `
# L'humain oublie, la machine non

La meilleure stratégie de mise à jour est l'automatisation.
- Activez les mises à jour automatiques sur Windows, macOS, iOS et Android.
- Pour les logiciels tiers (navigateurs, Adobe), activez aussi l'auto-update.

## Le redémarrage
Beaucoup de mises à jour nécessitent un redémarrage pour s'appliquer. Ne laissez pas votre ordinateur en veille pendant des mois. Redémarrez au moins une fois par semaine.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Auto-update",
              minScore: 80,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi faut-il redémarrer son ordinateur régulièrement ?",
                  options: [
                    { text: "Pour le laisser se reposer", isCorrect: false },
                    { text: "Pour appliquer les mises à jour en attente", isCorrect: true },
                    { text: "Pour économiser l'électricité", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Mises à jour des objets connectés (IoT)",
            content: `
# Les oubliés de la sécurité

Votre frigo, votre caméra de surveillance, votre ampoule connectée... Ce sont des ordinateurs.

## Le risque
Les fabricants d'IoT négligent souvent la sécurité. Les mises à jour sont rares ou difficiles à installer.
Un pirate peut utiliser votre caméra non mise à jour pour espionner chez vous ou attaquer d'autres sites (DDoS).

## Conseil
Vérifiez régulièrement l'application de gestion de vos objets connectés pour voir si une mise à jour est disponible.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: IoT",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi les objets connectés sont-ils souvent vulnérables ?",
                  options: [
                    { text: "Ils n'ont pas d'écran", isCorrect: false },
                    { text: "Les mises à jour sont souvent négligées par les fabricants et les utilisateurs", isCorrect: true },
                    { text: "Ils sont trop petits", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Fin de vie (EOL)",
        lessons: [
          {
            title: "Quand le support s'arrête",
            content: `
# End of Life (EOL)

Tous les logiciels ont une date de péremption. Après cette date, l'éditeur ne publie plus de correctifs de sécurité.

## Le danger
Utiliser Windows 7 ou un vieil iPhone aujourd'hui est très risqué. Si une nouvelle faille est découverte, elle ne sera **jamais** corrigée. Votre appareil restera vulnérable pour toujours.

## Que faire ?
- Mettre à niveau vers une version supportée.
- Changer de matériel si nécessaire.
- Isoler la machine du réseau (si elle est indispensable pour une vieille machine industrielle par exemple).
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: EOL",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Est-il sûr d'utiliser un système d'exploitation qui n'est plus supporté (EOL) ?",
                  options: [
                    { text: "Oui, si on a un antivirus", isCorrect: false },
                    { text: "Non, car les nouvelles failles ne seront jamais corrigées", isCorrect: true },
                    { text: "Oui, c'est vintage", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Obsolescence programmée et sécurité",
            content: `
# Sécurité vs Écologie

Parfois, un appareil fonctionne encore très bien physiquement, mais il ne reçoit plus de mises à jour de sécurité.

## Le dilemme
Faut-il jeter un smartphone fonctionnel juste parce qu'il n'a plus de patchs ?
Pour la sécurité : **Oui** (ou ne plus l'utiliser pour des données sensibles).
Pour la planète : **Non**.

## Alternatives
Sur Android, on peut parfois installer des systèmes alternatifs (LineageOS) pour continuer à avoir des mises à jour de sécurité sur du vieux matériel.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Obsolescence",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quelle est une solution pour prolonger la vie sécurisée d'un vieux smartphone Android ?",
                  options: [
                    { text: "Le mettre au congélateur", isCorrect: false },
                    { text: "Installer une ROM alternative maintenue par la communauté (ex: LineageOS)", isCorrect: true },
                    { text: "Ne plus jamais l'allumer", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Sauvegarde et récupération des données",
    slug: "backup",
    description: "Mettez vos données à l'abri des ransomwares, des pannes matérielles et des erreurs humaines.",
    imageUrl: "https://images.unsplash.com/photo-1580508174046-170816f65662?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Stratégies de sauvegarde",
        lessons: [
          {
            title: "La règle du 3-2-1",
            content: `
# Ne perdez jamais vos données

Disque dur HS, vol d'ordinateur, incendie, ou pire : **Ransomware**.

## La règle d'or : 3-2-1
Pour être en sécurité, vous devez avoir :
- **3** copies de vos données (l'original + 2 sauvegardes).
- Sur **2** supports différents (ex: Disque dur externe + Cloud).
- Dont **1** copie hors site (Cloud ou disque chez un ami/au bureau).
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: 3-2-1",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Que signifie le '1' dans la règle 3-2-1 ?",
                  options: [
                    { text: "1 seule copie des données", isCorrect: false },
                    { text: "1 copie conservée hors site (ailleurs)", isCorrect: true },
                    { text: "1 vérification par an", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Fréquence des sauvegardes",
            content: `
# RPO : Recovery Point Objective

Combien de travail êtes-vous prêt à perdre ? 1 heure ? 1 jour ? 1 semaine ?

## Automatisation
Si vous devez y penser, vous ne le ferez pas.
- **Sauvegarde continue** : Idéal (ex: Dropbox, OneDrive). Chaque modification est sauvée.
- **Sauvegarde quotidienne** : Minimum vital pour une entreprise.
- **Sauvegarde hebdomadaire** : Risqué. Perdre une semaine de travail est douloureux.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Fréquence",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quelle est la meilleure fréquence de sauvegarde ?",
                  options: [
                    { text: "Une fois par an", isCorrect: false },
                    { text: "Continue ou quotidienne, et automatisée", isCorrect: true },
                    { text: "Quand on y pense", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Supports et Technologies",
        lessons: [
          {
            title: "Cloud vs Local",
            content: `
# Où sauvegarder ?

## Disque Dur Externe / NAS
- **Avantages** : Rapide, pas d'abonnement, contrôle total.
- **Inconvénients** : Peut être volé ou détruit en même temps que l'ordinateur (incendie).

## Cloud (Google Drive, OneDrive, Backblaze)
- **Avantages** : Automatique, hors site (protège contre l'incendie/vol).
- **Inconvénients** : Nécessite internet, abonnement payant, confiance en l'hébergeur.

**L'idéal est de combiner les deux.**
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Supports",
              minScore: 80,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est l'avantage principal de la sauvegarde Cloud ?",
                  options: [
                    { text: "C'est gratuit", isCorrect: false },
                    { text: "Elle est stockée hors site, protégeant contre les sinistres physiques", isCorrect: true },
                    { text: "C'est plus rapide que l'USB", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Chiffrement des sauvegardes",
            content: `
# Protéger la copie

Si vous sauvegardez vos données sensibles sur un disque dur externe et que vous le perdez, le voleur a tout.

## Chiffrer le disque
Utilisez BitLocker (Windows) ou FileVault (macOS) pour chiffrer votre disque de sauvegarde.
Pour le Cloud, vérifiez si le fournisseur chiffre vos données (idéalement avec une clé que vous seul possédez, mais c'est rare).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Chiffrement Backup",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi chiffrer ses sauvegardes ?",
                  options: [
                    { text: "Pour qu'elles prennent moins de place", isCorrect: false },
                    { text: "Pour empêcher un voleur de lire les données en cas de vol du support", isCorrect: true },
                    { text: "C'est obligatoire par la loi", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Protection contre les Ransomwares",
        lessons: [
          {
            title: "Sauvegardes immuables",
            content: `
# Quand le virus attaque la sauvegarde

Les ransomwares modernes cherchent vos sauvegardes pour les chiffrer aussi. Si votre disque dur externe est branché en permanence, il sera chiffré.

## Contre-mesures
1. **Débrancher** le disque dur après la sauvegarde (Air Gap).
2. **Sauvegardes immuables** : Certains clouds proposent une option "Object Lock" qui empêche la modification ou la suppression des fichiers pendant une durée définie (ex: 30 jours), même par l'administrateur.
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: Ransomware",
              minScore: 80,
              xpReward: 100,
              questions: [
                {
                  text: "Pourquoi ne faut-il pas laisser son disque de sauvegarde branché en permanence ?",
                  options: [
                    { text: "Pour économiser de l'énergie", isCorrect: false },
                    { text: "Car un ransomware pourrait chiffrer aussi la sauvegarde", isCorrect: true },
                    { text: "Ça use le câble", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Air Gap : La déconnexion physique",
            content: `
# La sécurité ultime

L'Air Gap consiste à isoler physiquement un ordinateur ou un support de stockage de tout réseau.

## Application aux sauvegardes
Une fois la sauvegarde terminée sur votre disque USB, **débranchez-le** et rangez-le dans un tiroir (ou un coffre-fort).
Un virus ne peut pas traverser l'air pour atteindre un disque débranché.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Air Gap",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qu'est-ce que l'Air Gap ?",
                  options: [
                    { text: "Une marque de vêtements", isCorrect: false },
                    { text: "L'isolation physique d'un système (déconnecté du réseau)", isCorrect: true },
                    { text: "Un antivirus cloud", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Plan de Reprise d'Activité",
        lessons: [
          {
            title: "Tester ses sauvegardes",
            content: `
# La sauvegarde de Schrödinger

Une sauvegarde que l'on n'a jamais testée **n'existe pas**.
Il est fréquent de découvrir le jour du crash que la sauvegarde est vide, corrompue ou qu'elle s'est arrêtée il y a 6 mois.

## Le test de restauration
Régulièrement (ex: tous les 6 mois), essayez de récupérer un fichier au hasard ou de restaurer tout le système. C'est le seul moyen d'être sûr.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Restauration",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Une sauvegarde non testée est...",
                  options: [
                    { text: "Une sauvegarde quand même", isCorrect: false },
                    { text: "Considérée comme inexistante ou faillie", isCorrect: true },
                    { text: "Suffisante", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Restauration granulaire vs complète",
            content: `
# Tout ou rien ?

## Restauration complète (Bare Metal)
On remet tout le système à zéro. Utile après un crash disque ou un ransomware total. C'est long.

## Restauration granulaire (Fichier par fichier)
Vous avez effacé par erreur "Rapport_Final.docx". Vous ne voulez pas restaurer tout Windows pour ça.
Une bonne solution de sauvegarde permet de naviguer dans les versions passées et de récupérer juste ce fichier.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Granularité",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qu'est-ce que la restauration granulaire ?",
                  options: [
                    { text: "Restaurer le système avec des grains de sable", isCorrect: false },
                    { text: "La capacité de restaurer des fichiers individuels sans tout écraser", isCorrect: true },
                    { text: "Restaurer uniquement le fond d'écran", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Introduction au social engineering",
    slug: "social-engineering",
    description: "Comprenez comment les pirates manipulent la psychologie humaine pour obtenir ce qu'ils veulent sans pirater un seul ordinateur.",
    imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Psychologie du pirate",
        lessons: [
          {
            title: "Le piratage humain",
            content: `
# Le maillon faible, c'est vous

L'ingénierie sociale est l'art de manipuler les gens.

## Les leviers psychologiques
1. **L'autorité** : "C'est le PDG qui demande."
2. **La peur** : "Votre compte va être bloqué."
3. **L'urgence** : "Faites-le maintenant."
4. **La sympathie** : "Je suis nouveau, aidez-moi."
            `,
            xpReward: 200,
            quiz: {
              title: "Quiz: Manipulation",
              minScore: 80,
              xpReward: 100,
              questions: [
                {
                  text: "Quel levier psychologique joue sur la volonté d'aider son prochain ?",
                  options: [
                    { text: "L'autorité", isCorrect: false },
                    { text: "La sympathie / La serviabilité", isCorrect: true },
                    { text: "La peur", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Les biais cognitifs",
            content: `
# Pourquoi notre cerveau nous trahit

Les pirates exploitent des failles dans notre façon de penser.

## Biais de confirmation
On a tendance à croire ce qui confirme nos attentes. Si vous attendez un colis, vous cliquerez plus facilement sur un SMS "Colis en attente".

## Biais d'engagement
Une fois qu'on a commencé une action (répondre à un sondage), on a tendance à vouloir la finir, même si elle devient suspecte (demande de carte bancaire à la fin).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Biais",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qu'est-ce que le biais d'engagement ?",
                  options: [
                    { text: "La peur de s'engager", isCorrect: false },
                    { text: "La tendance à continuer une action commencée", isCorrect: true },
                    { text: "Un contrat de mariage", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Techniques de manipulation",
        lessons: [
          {
            title: "Pretexting et Baiting",
            content: `
# Scénarios d'attaque

## Pretexting (Le scénario)
Le pirate invente une histoire pour obtenir des infos.
Ex: "Bonjour, je suis du service informatique, on fait une mise à jour, j'ai besoin de votre mot de passe."

## Baiting (L'appât)
Le pirate laisse traîner quelque chose de tentant.
Ex: Une clé USB avec l'étiquette "Plan de licenciement" ou "Salaires". La curiosité pousse la victime à la brancher, infectant son PC.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Techniques",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Qu'est-ce que le Baiting ?",
                  options: [
                    { text: "Envoyer des emails de menace", isCorrect: false },
                    { text: "Utiliser un appât (ex: clé USB) pour piéger la victime", isCorrect: true },
                    { text: "Insulter la victime", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Quid Pro Quo (Donnant-Donnant)",
            content: `
# "Je t'aide, tu m'aides"

Le pirate propose un service en échange d'une information.

## L'attaque du faux support
Le pirate appelle des employés au hasard : "Bonjour, je suis du support, avez-vous des problèmes informatiques ?".
Si l'employé dit "Oui, mon PC est lent", le pirate répond "Je peux réparer ça, donnez-moi votre mot de passe".
L'employé est reconnaissant et donne l'accès.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Quid Pro Quo",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Sur quoi repose l'attaque Quid Pro Quo ?",
                  options: [
                    { text: "L'échange d'un service contre une information", isCorrect: true },
                    { text: "La menace physique", isCorrect: false },
                    { text: "Le vol de matériel", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Ingénierie Sociale Physique",
        lessons: [
          {
            title: "Tailgating et Shoulder Surfing",
            content: `
# L'intrusion physique

## Tailgating (Le petit train)
Le pirate suit un employé autorisé qui passe une porte sécurisée. Il profite de la politesse ("Tenez, je vous tiens la porte") pour entrer sans badge.

## Shoulder Surfing (Regarder par-dessus l'épaule)
Le pirate regarde votre écran ou votre clavier quand vous tapez votre mot de passe, dans le train, au café ou au bureau.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Physique",
              minScore: 80,
              xpReward: 50,
              questions: [
                {
                  text: "Comment éviter le Tailgating ?",
                  options: [
                    { text: "Courir vite", isCorrect: false },
                    { text: "Ne jamais laisser entrer une personne sans badge, même par politesse", isCorrect: true },
                    { text: "Fermer les yeux", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Dumpster Diving (Fouille de poubelles)",
            content: `
# Vos déchets valent de l'or

On jette souvent des documents sensibles sans réfléchir.

## Ce qu'on trouve
- Organigrammes (noms des employés).
- Mots de passe notés sur post-it.
- Factures, contrats.
Ces informations servent à préparer des attaques de phishing très crédibles.

## La solution
Utilisez une déchiqueteuse pour tout document professionnel avant de le jeter.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Poubelles",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi faut-il déchiqueter les documents sensibles ?",
                  options: [
                    { text: "Pour faire des confettis", isCorrect: false },
                    { text: "Pour éviter que des pirates ne récupèrent des infos dans les poubelles", isCorrect: true },
                    { text: "Pour remplir la poubelle plus vite", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Culture de sécurité",
        lessons: [
          {
            title: "Trust but Verify",
            content: `
# Faites confiance, mais vérifiez

La politesse et la serviabilité sont des qualités, mais les pirates les exploitent.

## Adopter les bons réflexes
- Si quelqu'un vous demande une info sensible, vérifiez son identité.
- Ne donnez jamais de mot de passe, même au support IT.
- Verrouillez votre session (Windows + L) dès que vous quittez votre poste.
- Utilisez un filtre de confidentialité sur votre écran en déplacement.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Culture",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Que devez-vous faire en quittant votre bureau pour aller chercher un café ?",
                  options: [
                    { text: "Rien, je reviens dans 2 minutes", isCorrect: false },
                    { text: "Verrouiller ma session", isCorrect: true },
                    { text: "Éteindre l'écran", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Politique du bureau propre",
            content: `
# Clean Desk Policy

Un bureau rangé est un bureau sécurisé.

## Les règles
- Aucun document sensible ne doit traîner sur le bureau le soir.
- Les tiroirs doivent être fermés à clé.
- Les tableaux blancs doivent être effacés après les réunions.
Cela empêche le vol d'informations par le personnel de ménage, les visiteurs ou les intrus.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Clean Desk",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est l'objectif de la politique du bureau propre ?",
                  options: [
                    { text: "Faire plaisir au patron", isCorrect: false },
                    { text: "Empêcher la fuite d'informations visuelles", isCorrect: true },
                    { text: "Avoir de la place pour mettre les pieds", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Navigation et confidentialité en ligne",
    slug: "privacy",
    description: "Cookies, traceurs, navigation privée... Apprenez à protéger votre vie privée sur le web.",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Traces numériques",
        lessons: [
          {
            title: "Qui vous espionne ?",
            content: `
# Vous n'êtes jamais seul

Sur internet, chaque clic est enregistré.

## Les Cookies
Ce sont de petits fichiers déposés sur votre ordinateur.
- **Cookies tiers** : Déposés par des régies publicitaires pour vous suivre de site en site.

## Fingerprinting
Même sans cookies, on peut vous identifier grâce à la configuration unique de votre navigateur (version, résolution écran, polices installées).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Traces",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "A quoi servent les cookies tiers ?",
                  options: [
                    { text: "A améliorer l'ergonomie du site", isCorrect: false },
                    { text: "A vous suivre de site en site pour la publicité ciblée", isCorrect: true },
                    { text: "A vous donner des gâteaux", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Data Brokers",
            content: `
# Le marché de vos données

Vos données valent de l'argent. Beaucoup d'argent.

## Qui sont les Data Brokers ?
Ce sont des entreprises (comme Acxiom, Experian) qui achètent, agrègent et revendent des profils complets sur vous : âge, revenus, maladies, opinions politiques, achats...
Ils collectent ces infos via les cartes de fidélité, les registres publics et les réseaux sociaux.

## Pourquoi c'est dangereux ?
Ces profils peuvent être utilisés pour vous refuser un crédit, une assurance, ou pour manipuler votre vote.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Data Brokers",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Que font les Data Brokers ?",
                  options: [
                    { text: "Ils vendent des maisons", isCorrect: false },
                    { text: "Ils achètent et revendent vos données personnelles", isCorrect: true },
                    { text: "Ils réparent des ordinateurs", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Outils de protection",
        lessons: [
          {
            title: "Bloqueurs et Navigation Privée",
            content: `
# Reprenez le contrôle

## Bloqueurs de publicité (uBlock Origin)
Ils bloquent les pubs, mais aussi les traceurs qui vous espionnent. C'est indispensable pour la sécurité (Malvertising) et la vie privée.

## Navigation Privée
Elle ne vous rend **pas** invisible. Elle empêche juste l'enregistrement de l'historique sur **votre** ordinateur. Votre FAI et les sites voient tout.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Outils",
              minScore: 80,
              xpReward: 60,
              questions: [
                {
                  text: "La navigation privée masque-t-elle votre activité à votre fournisseur d'accès ?",
                  options: [
                    { text: "Oui", isCorrect: false },
                    { text: "Non", isCorrect: true }
                  ]
                }
              ]
            }
          },
          {
            title: "Moteurs de recherche respectueux",
            content: `
# Google sait tout

Google vit de la publicité ciblée. Il a besoin de tout savoir sur vous.

## Alternatives
Des moteurs comme **DuckDuckGo** ou **Qwant** ne vous tracent pas.
Ils affichent des publicités basées sur votre recherche actuelle (ex: "acheter vélo"), pas sur votre historique des 10 dernières années.

## VPN + Tor
Pour un anonymat plus poussé, l'utilisation d'un VPN ou du navigateur Tor est nécessaire.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Moteurs",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est l'avantage de DuckDuckGo ?",
                  options: [
                    { text: "Il trouve plus de résultats", isCorrect: false },
                    { text: "Il ne stocke pas votre historique de recherche pour vous profiler", isCorrect: true },
                    { text: "Il est payant", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Données personnelles et RGPD",
        lessons: [
          {
            title: "Vos droits",
            content: `
# RGPD

Le Règlement Général sur la Protection des Données (Europe) vous donne des droits :
- **Droit d'accès** : Savoir ce qu'ils savent sur vous.
- **Droit à l'oubli** : Demander la suppression de vos données.
- **Consentement** : On ne peut pas collecter vos données sans votre accord (les fameux bandeaux cookies).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: RGPD",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel droit permet de demander la suppression de ses données ?",
                  options: [
                    { text: "Le droit à l'oubli", isCorrect: true },
                    { text: "Le droit de silence", isCorrect: false },
                    { text: "Le droit de retrait", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Gérer ses préférences cookies",
            content: `
# "Accepter tout" ou "Refuser tout" ?

On clique souvent sur "Accepter" pour se débarrasser de la fenêtre. C'est une erreur.

## Le bouton "Refuser tout"
Depuis peu, la CNIL impose qu'il soit aussi facile de refuser que d'accepter.
Si vous refusez, le site doit quand même fonctionner (sauf pour les fonctionnalités qui dépendent strictement des cookies, comme "rester connecté").

## L'intérêt légitime
Attention, parfois "Refuser tout" ne suffit pas, il faut aller décocher manuellement l'option "Intérêt légitime" dans les paramètres avancés de certains bandeaux vicieux.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Cookies",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Si vous refusez les cookies publicitaires, le site est-il accessible ?",
                  options: [
                    { text: "Non, l'accès est bloqué", isCorrect: false },
                    { text: "Oui, le site doit rester accessible", isCorrect: true },
                    { text: "Seulement la page d'accueil", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Smartphones et Géolocalisation",
        lessons: [
          {
            title: "La surveillance de poche",
            content: `
# Votre mouchard personnel

Votre téléphone sait où vous êtes, où vous dormez, où vous travaillez.

## Métadonnées
Même si le contenu de vos messages est chiffré, les métadonnées (qui parle à qui, quand, et d'où) en disent long sur votre vie.

## Limiter le traçage
- Désactivez la localisation pour les apps qui n'en ont pas besoin.
- Désactivez l'identifiant publicitaire (Ad ID) dans les réglages.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Mobile Privacy",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Que sont les métadonnées ?",
                  options: [
                    { text: "Le contenu des messages", isCorrect: false },
                    { text: "Les informations sur la communication (heure, lieu, destinataire)", isCorrect: true },
                    { text: "Des données météo", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Permissions abusives des apps mobiles",
            content: `
# Pourquoi cette lampe torche veut mes contacts ?

Beaucoup d'applications gratuites se financent en revendant vos données.

## Vérifier les permissions
Sur iOS et Android, vous pouvez voir quelles apps ont accès à quoi (Micro, Caméra, Position, Contacts).
Faites le ménage régulièrement.
Si une app demande une permission illogique, désinstallez-la.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Permissions",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Que faire si une application demande une permission suspecte ?",
                  options: [
                    { text: "Lui donner, elle sait ce qu'elle fait", isCorrect: false },
                    { text: "Refuser la permission ou désinstaller l'application", isCorrect: true },
                    { text: "Éteindre le téléphone", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Réseaux sociaux et protection des données",
    slug: "social-media",
    description: "Gérez votre réputation en ligne et sécurisez vos profils sociaux contre l'usurpation d'identité.",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Hygiène numérique",
        lessons: [
          {
            title: "Ce que vous postez reste",
            content: `
# L'internet n'oublie rien

Une photo de soirée postée il y a 10 ans peut ressortir lors d'un entretien d'embauche.

## Paramètres de confidentialité
Par défaut, beaucoup de réseaux sociaux sont publics.
- Vérifiez qui peut voir vos posts (Amis seulement ?).
- Désactivez la localisation automatique des posts.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Réseaux Sociaux",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Qui devrait pouvoir voir vos photos personnelles ?",
                  options: [
                    { text: "Tout le monde (Public)", isCorrect: false },
                    { text: "Vos amis uniquement (Privé)", isCorrect: true },
                    { text: "Les moteurs de recherche", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Nettoyer son passé numérique",
            content: `
# Le grand ménage

Vous avez changé, mais vos vieux tweets sont toujours là.

## Outils de nettoyage
Des outils comme TweetDelete ou Jumbo Privacy permettent de supprimer automatiquement les vieux posts.
C'est une bonne pratique pour réduire votre surface d'attaque (et éviter les polémiques).

## La règle des 3 P
Avant de poster : Est-ce **P**ositif ? Est-ce **P**ertinent ? Est-ce **P**rivé ?
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Nettoyage",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi supprimer ses vieux posts ?",
                  options: [
                    { text: "Pour faire de la place sur le serveur", isCorrect: false },
                    { text: "Pour maîtriser son image et réduire les informations disponibles pour les pirates", isCorrect: true },
                    { text: "Parce que c'est la mode", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Usurpation d'identité",
        lessons: [
          {
            title: "Le clonage de profil",
            content: `
# "J'ai perdu mes codes, ajoute mon nouveau compte"

Un pirate copie votre photo et votre nom, crée un nouveau compte, et demande à tous vos amis de l'ajouter.
Ensuite, il leur demande de l'argent ou leur envoie des liens piégés.

## Comment réagir ?
- Signalez le faux profil à la plateforme.
- Prévenez vos amis sur votre VRAI profil.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Clonage",
              minScore: 80,
              xpReward: 60,
              questions: [
                {
                  text: "Un ami vous envoie une nouvelle demande d'ami alors que vous êtes déjà amis. Que faites-vous ?",
                  options: [
                    { text: "J'accepte tout de suite", isCorrect: false },
                    { text: "Je vérifie auprès de lui par un autre moyen (SMS/Tel) s'il a vraiment changé de compte", isCorrect: true },
                    { text: "Je lui envoie de l'argent", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Arnaques aux sentiments (Brouteurs)",
            content: `
# L'amour aveugle

Les "Brouteurs" créent de faux profils séduisants pour manipuler émotionnellement leurs victimes.

## Le scénario
Après des semaines de discussion romantique, le "militaire en mission" ou la "jeune femme en détresse" a soudainement besoin d'argent pour un billet d'avion ou une opération.
Ne jamais envoyer d'argent à quelqu'un que vous n'avez jamais rencontré physiquement.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Romance Scam",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est le signe d'une arnaque aux sentiments ?",
                  options: [
                    { text: "La personne demande de l'argent sans jamais vous avoir rencontré", isCorrect: true },
                    { text: "La personne écrit des poèmes", isCorrect: false },
                    { text: "La personne habite dans la même ville", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Sécuriser ses comptes",
        lessons: [
          {
            title: "2FA et Applications tierces",
            content: `
# Verrouillez la porte

## Double Authentification (2FA)
Activez-la partout (Facebook, Instagram, LinkedIn, Twitter). C'est la protection n°1 contre le piratage de compte.

## Le ménage des applications
Vous avez sûrement utilisé "Se connecter avec Facebook" pour des jeux ou des quiz il y a 5 ans. Ces apps ont toujours accès à vos données.
Allez dans les paramètres et révoquez les accès inutiles.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Sécurisation",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Quelle est la mesure la plus efficace pour protéger un compte réseau social ?",
                  options: [
                    { text: "Mettre une photo de profil effrayante", isCorrect: false },
                    { text: "Activer l'authentification à deux facteurs (2FA)", isCorrect: true },
                    { text: "Ne jamais poster", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Alertes de connexion",
            content: `
# Qui est là ?

Activez les alertes de connexion.
Si quelqu'un se connecte à votre compte depuis un nouvel appareil ou un autre pays, vous recevez immédiatement un email ou une notification.

## Que faire si je reçois une alerte ?
Si ce n'est pas vous :
1. Changez votre mot de passe immédiatement.
2. Déconnectez toutes les sessions actives (option souvent disponible dans les paramètres de sécurité).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Alertes",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "A quoi servent les alertes de connexion ?",
                  options: [
                    { text: "A dire bonjour", isCorrect: false },
                    { text: "A vous prévenir si quelqu'un accède à votre compte depuis un lieu inhabituel", isCorrect: true },
                    { text: "A vous rappeler votre mot de passe", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Réputation professionnelle",
        lessons: [
          {
            title: "OSINT et Recrutement",
            content: `
# Tout savoir sur vous

L'OSINT (Open Source Intelligence) consiste à chercher des infos publiques.
Les recruteurs (et les pirates) l'utilisent.

## Googlez-vous
Tapez votre nom dans Google. Ce qui ressort correspond-il à l'image que vous voulez donner ?
Si vous trouvez des vieux blogs ou photos gênantes, essayez de les supprimer.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: E-Réputation",
              minScore: 80,
              xpReward: 50,
              questions: [
                {
                  text: "Pourquoi est-il important de vérifier ce qui apparaît sur vous dans Google ?",
                  options: [
                    { text: "Par narcissisme", isCorrect: false },
                    { text: "Pour maîtriser son image numérique vis-à-vis des recruteurs ou clients", isCorrect: true },
                    { text: "Pour voir si on est célèbre", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Séparer Pro et Perso",
            content: `
# LinkedIn vs Facebook

Ne mélangez pas les genres.

## LinkedIn
C'est un réseau professionnel. Évitez les opinions politiques tranchées ou les photos de vacances. C'est votre CV public.

## Facebook / Instagram
Gardez-les privés. Vos collègues ou votre patron n'ont pas besoin de voir vos photos de plage.
Utilisez des listes d'amis pour restreindre qui voit quoi.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Pro/Perso",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quelle est une bonne pratique sur les réseaux sociaux ?",
                  options: [
                    { text: "Tout partager avec tout le monde", isCorrect: false },
                    { text: "Séparer sa vie professionnelle et personnelle (paramètres de confidentialité)", isCorrect: true },
                    { text: "Ajouter son patron sur Snapchat", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    title: "Sécurité des achats en ligne",
    slug: "ecommerce",
    description: "Achetez en toute sérénité. Reconnaître les sites sécurisés et utiliser des moyens de paiement sûrs.",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80",
    chapters: [
      {
        title: "1. Paiements sécurisés",
        lessons: [
          {
            title: "HTTPS et Cadenas",
            content: `
# Le cadenas ne suffit pas

Le petit cadenas (HTTPS) signifie que la connexion est chiffrée.
MAIS, cela ne garantit pas que le vendeur est honnête. Un site de phishing peut aussi avoir un cadenas !

## Moyens de paiement sûrs
1. **Cartes virtuelles** : Votre banque génère un numéro unique pour un seul achat.
2. **Intermédiaires (PayPal)** : Vous ne donnez pas votre numéro de carte au vendeur.
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Achats",
              minScore: 80,
              xpReward: 60,
              questions: [
                {
                  text: "Le cadenas vert (HTTPS) garantit-il que le site est honnête ?",
                  options: [
                    { text: "Non, cela garantit juste que la connexion est chiffrée", isCorrect: true },
                    { text: "Oui, c'est une certification officielle", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "3D Secure et validation mobile",
            content: `
# La double validation

Pour les achats en ligne, la banque demande souvent une confirmation.

## 3D Secure (Verified by Visa / MasterCard)
Avant, c'était un code SMS.
Maintenant, c'est souvent une notification dans l'application de votre banque.
C'est une protection cruciale : si un pirate vole votre numéro de carte, il ne peut pas acheter sans votre téléphone.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: 3D Secure",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "A quoi sert la validation 3D Secure ?",
                  options: [
                    { text: "A avoir une réduction", isCorrect: false },
                    { text: "A confirmer que c'est bien le propriétaire de la carte qui achète", isCorrect: true },
                    { text: "A payer en 3 fois", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "2. Détecter les faux sites",
        lessons: [
          {
            title: "Trop beau pour être vrai",
            content: `
# L'arnaque au Dropshipping et contrefaçon

Un iPhone 15 à 200€ ? C'est une arnaque.

## Indices de confiance
- **Mentions légales** : Sont-elles présentes ? Y a-t-il une adresse physique, un numéro SIRET ?
- **Avis clients** : Cherchez "NomDuSite avis" sur Google. Attention aux faux avis sur le site lui-même.
- **Orthographe** : Un site bourré de fautes est suspect.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Faux sites",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Quel élément juridique est obligatoire sur un site marchand français ?",
                  options: [
                    { text: "La photo du PDG", isCorrect: false },
                    { text: "Les mentions légales (SIRET, Adresse, Contact)", isCorrect: true },
                    { text: "Un blog", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Vérifier l'âge du domaine (Whois)",
            content: `
# Depuis quand ce site existe-t-il ?

Les sites d'arnaque sont souvent créés quelques jours avant les soldes ou Noël, puis disparaissent.

## Outils Whois
Vous pouvez vérifier la date de création d'un site sur \`whois.domaintools.com\`.
Si le site prétend être "Leader depuis 10 ans" mais que le domaine a été créé il y a 3 jours : **Fuyez**.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Whois",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Si un site de vente a été créé il y a 2 jours, est-ce suspect ?",
                  options: [
                    { text: "Oui, très suspect pour un site qui se dit leader", isCorrect: true },
                    { text: "Non, c'est une startup", isCorrect: false },
                    { text: "Ça dépend de la météo", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "3. Droits du consommateur",
        lessons: [
          {
            title: "Rétractation et Litiges",
            content: `
# Vos droits en Europe

## Droit de rétractation
En UE, vous avez **14 jours** pour changer d'avis et renvoyer le produit (sauf produits personnalisés ou périssables).

## Chargeback (Rétrofacturation)
Si vous avez payé par carte et que le produit n'est jamais arrivé (et que le vendeur fait le mort), vous pouvez parfois demander à votre banque d'annuler la transaction (sous conditions).
            `,
            xpReward: 120,
            quiz: {
              title: "Quiz: Droits",
              minScore: 80,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est le délai légal de rétractation pour un achat en ligne en UE ?",
                  options: [
                    { text: "7 jours", isCorrect: false },
                    { text: "14 jours", isCorrect: true },
                    { text: "30 jours", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Garanties et Assurances",
            content: `
# Garantie légale

En Europe, la garantie légale de conformité est de **2 ans** pour les produits neufs.
Le vendeur doit réparer ou remplacer le produit en panne.

## Assurances complémentaires
Les sites vous proposent souvent des assurances "casse et vol". Lisez bien les petites lignes, souvent elles font doublon avec votre assurance habitation ou carte bancaire.
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Garantie",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quelle est la durée de la garantie légale de conformité en Europe ?",
                  options: [
                    { text: "6 mois", isCorrect: false },
                    { text: "1 an", isCorrect: false },
                    { text: "2 ans", isCorrect: true }
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        title: "4. Sécurité des comptes clients",
        lessons: [
          {
            title: "Ne pas enregistrer sa carte",
            content: `
# La commodité vs La sécurité

Les sites vous proposent d'enregistrer votre carte pour "aller plus vite la prochaine fois".
**Refusez.**

Si le site (Amazon, Cdiscount, ou une petite boutique) se fait pirater, votre numéro de carte est dans la nature.
Prenez le temps de le retaper à chaque fois, ou utilisez un gestionnaire de mots de passe qui remplit les champs pour vous.
            `,
            xpReward: 150,
            quiz: {
              title: "Quiz: Carte Bancaire",
              minScore: 80,
              xpReward: 75,
              questions: [
                {
                  text: "Est-il recommandé d'enregistrer sa carte bancaire sur les sites marchands ?",
                  options: [
                    { text: "Oui, c'est plus pratique", isCorrect: false },
                    { text: "Non, cela augmente le risque en cas de piratage du site", isCorrect: true },
                    { text: "Seulement sur les sites américains", isCorrect: false }
                  ]
                }
              ]
            }
          },
          {
            title: "Utiliser PayPal ou Apple Pay",
            content: `
# Masquer ses données

Utiliser un intermédiaire de paiement ajoute une couche de sécurité.

## Avantages
- Le vendeur ne voit jamais votre numéro de carte.
- En cas de litige (produit non reçu), PayPal offre souvent une protection acheteur plus facile à activer que celle de la banque.
- C'est plus rapide (pas besoin de chercher sa carte).
            `,
            xpReward: 100,
            quiz: {
              title: "Quiz: Intermédiaires",
              minScore: 70,
              xpReward: 50,
              questions: [
                {
                  text: "Quel est l'avantage d'utiliser PayPal ou Apple Pay ?",
                  options: [
                    { text: "C'est moins cher", isCorrect: false },
                    { text: "Le vendeur n'a pas accès à vos coordonnées bancaires", isCorrect: true },
                    { text: "C'est obligatoire", isCorrect: false }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  }
]

async function main() {
  console.log('Start seeding ...')

  // Create Demo User if not exists
  const hashedPassword = await bcrypt.hash("password123", 10)
  await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: {
      role: "ADMIN" // Make demo user admin for testing
    },
    create: {
      email: "demo@example.com",
      name: "Demo User",
      password: hashedPassword,
      role: "ADMIN",
      xp: 1250,
      level: 5,
      currentStreak: 3,
      longestStreak: 7
    }
  })

  // Create Admin User
  await prisma.user.upsert({
    where: { email: "admin@platform.com" },
    update: {},
    create: {
      email: "admin@platform.com",
      name: "Platform Admin",
      password: hashedPassword,
      role: "ADMIN",
      xp: 9999,
      level: 99,
    }
  })
  console.log('Users ready.')

  // Create Badges
  await prisma.badge.createMany({
    data: [
      { name: "Cyber Initié", description: "Complétez votre première formation.", iconUrl: "badge-initie", criteria: "course_1" },
      { name: "Expert Mots de Passe", description: "Obtenez 100% au quiz Mots de Passe.", iconUrl: "badge-password", criteria: "PERFECT_SCORE" },
      { name: "Défenseur Phishing", description: "Terminez le module Phishing.", iconUrl: "badge-phishing", criteria: "course_phishing" },
      { name: "Série de 3 jours", description: "Connectez-vous 3 jours de suite.", iconUrl: "badge-streak-3", criteria: "STREAK_3" },
      { name: "Série de 7 jours", description: "Connectez-vous 7 jours de suite.", iconUrl: "badge-streak-7", criteria: "STREAK_7" }
    ]
  })

  // Seed Courses
  for (const courseData of courses) {
    // Create Course
    const course = await prisma.course.upsert({
      where: { slug: courseData.slug },
      update: {
        title: courseData.title,
        description: courseData.description,
        imageUrl: courseData.imageUrl,
        published: true
      },
      create: {
        title: courseData.title,
        slug: courseData.slug,
        description: courseData.description,
        imageUrl: courseData.imageUrl,
        published: true
      }
    })

    // CLEANUP: Delete existing chapters to avoid duplicates when re-seeding
    await prisma.chapter.deleteMany({
      where: { courseId: course.id }
    })

    // Create Chapters & Lessons
    if (courseData.chapters) {
      for (const [cIndex, chapterData] of courseData.chapters.entries()) {
        const chapter = await prisma.chapter.create({
          data: {
            title: chapterData.title,
            courseId: course.id,
            position: cIndex + 1
          }
        })

        for (const [lIndex, lessonData] of chapterData.lessons.entries()) {
          const lesson = await prisma.lesson.create({
            data: {
              title: lessonData.title,
              content: lessonData.content,
              chapterId: chapter.id,
              position: lIndex + 1,
              xpReward: lessonData.xpReward,
              type: "TEXT"
            }
          })

          if (lessonData.quiz) {
            const quiz = await prisma.quiz.create({
              data: {
                lessonId: lesson.id,
                title: lessonData.quiz.title,
                minScore: lessonData.quiz.minScore,
                xpReward: lessonData.quiz.xpReward
              }
            })

            for (const q of lessonData.quiz.questions) {
              const question = await prisma.question.create({
                data: {
                  quizId: quiz.id,
                  text: q.text
                }
              })

              await prisma.option.createMany({
                data: q.options.map(o => ({
                  questionId: question.id,
                  text: o.text,
                  isCorrect: o.isCorrect
                }))
              })
            }
          }
        }
      }
    }
    console.log(`Processed course: ${course.title}`)
  }
  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

