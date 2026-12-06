
frontend/.env
	
	# INTERNAL_BACKEND_URL="http://localhost:5000"
	INTERNAL_BACKEND_URL="http://k8s-crud-backend:5000"


$ docker login 
$ docker push javascriptforeverything/k8s-crud:backend
$ docker push javascriptforeverything/k8s-crud:frontend