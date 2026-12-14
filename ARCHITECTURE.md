# Architecture of `conwy`

```mermaid
flowchart

  app ---> components
  app ---> content
  app ---> framework
  gen ---> framework
  builders ---> framework
  content ---> framework
  components ---> framework
  tools ---> framework
```
