
## Project Structure

   ~/Desktop/k3s-lab/projects/k8s-crud  tree -L 3 -I '.git|node_modules|.next' .                                                                                      ✔  51s 
.
├── backend
│   ├── Dockerfile
│   ├── package.json
│   ├── src
│   │   └── index.ts
│   ├── tsconfig.json
│ 	└── yarn.lock
│
├── frontend
│    ├── dist
│    ├── Dockerfile
│    ├── index.html
│    ├── package.json
│    ├── src
│    │   ├── api.ts
│    │   ├── App.tsx
│    │   ├── main.tsx
│    │   ├── schema.ts
│    │   └── store.ts
│    ├── tsconfig.json
│    ├── vite.config.ts
│    ├── vite-env.d.ts
│    └── yarn.lock
│
├── deploy
│   ├── docker-compose.override.yaml
│   ├── docker-compose.yaml
│   └── readme.md
│
├── docker-compose.yaml
└── docker-compose.override.yaml


### Run Project
```
$ docker compose up -d
$ docker ps
```

Backend : http://localhost:5000
Frontend : http://localhost:5173
 
 
#### frontend/.env
	
	# INTERNAL_BACKEND_URL="http://localhost:5000"
	INTERNAL_BACKEND_URL="http://k8s-crud-backend:5000"



### Push To Docker Hub
```
$ docker login 
$ docker push javascriptforeverything/k8s-crud:backend
$ docker push javascriptforeverything/k8s-crud:frontend
```