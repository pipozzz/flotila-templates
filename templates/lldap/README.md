# LLDAP

Small LDAP server with a web page for users and groups, one sign-in for the apps that speak LDAP; the administrator made on the first start, the directory on a volume backed up daily. Needs flotila 0.36 or newer (extra ports).

Deploy it in flotila as `official:lldap` (or `lldap`): Templates, or an
environment's **From template**.

| Param | |
|---|---|
| `domain` | required: Public domain of the web page, e.g. users.example.com |
| `version` | default `v0.6.4`: Tag of the lldap/lldap image |
| `base_dn` | default `dc=example,dc=com`: Where the directory starts, often your domain |
| `admin_user` | default `admin`: Of the administrator |
| `admin_email` | required: Of the administrator |
| `admin_password` | required, secret: Of the administrator, at least 8 characters; used on the first start |
| `jwt_secret` | secret, generated if empty |
| `key_seed` | secret, generated if empty |

After the deploy: Open https://<domain> and sign in with the user name and password. Other apps of the project reach LDAP inside the cluster with the reference <name>.web--ldap.HOSTPORT (Insert reference in their env), base DN <base_dn>, users in ou=people, groups in ou=groups; make them an account of their own in the group lldap_strict_readonly. LDAP is not open to the internet.

See [template.yaml](template.yaml) for what it creates.
