# Exercise

It is time to start adding some real functionality to our project! As promised earlier, the project shall have a todo app functionality. So in this exercise


- add an input field. The input should not take todos that are over 140 characters long.
- add a send button. It does not have to send the todo yet.
- add a list of the existing todos with some hardcoded todos.


# Commands to run this exercise

## Create cluster exposing port 8081

```
k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2
docker exec k3d-k3s-default-agent-0 mkdir -p /tmp/kube
```

## Deploy app into a K8S cluster with ClusterIP service and PV

```
kubectl apply -f manifests
```

Now you can access web page browsing localhost:8081