# Docker Image für terhorst.io Portfolio

## Image bauen

```bash
docker build -t terhorst-portfolio:latest .
```

## Image als TAR exportieren

```bash
docker save terhorst-portfolio:latest -o terhorst-portfolio.tar
```

## Image als komprimiertes TAR exportieren (empfohlen)

```bash
docker save terhorst-portfolio:latest | gzip > terhorst-portfolio.tar.gz
```

## TAR-Image importieren (auf anderem System)

```bash
docker load -i terhorst-portfolio.tar
```

Oder bei komprimiertem TAR:

```bash
docker load < terhorst-portfolio.tar.gz
```

## Container starten

```bash
docker run -d -p 80:80 --name portfolio terhorst-portfolio:latest
```

Die Website ist dann unter `http://localhost` erreichbar.

## Mit custom Port

```bash
docker run -d -p 8080:80 --name portfolio terhorst-portfolio:latest
```

Die Website ist dann unter `http://localhost:8080` erreichbar.

## Image-Größe optimiert

Das Image verwendet einen Multi-Stage Build:
- **Build-Stage:** Node 22 Alpine für npm install und build
- **Production-Stage:** Nginx Alpine (nur ~5-10 MB) für das Serving der statischen Dateien

Finale Image-Größe: ca. 50-60 MB

