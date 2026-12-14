# Exercise

Connect the Log output application and the Ping pong application with HTTP. So, instead of sharing data via files, use an HTTP GET endpoint in the Ping pong app to respond with the number of pongs for the Log output app. Remove the volume between the two applications for the time being.

# Commands to run this exercise

## Create cluster exposing port 8080 and create temp folder in node

```
k3d cluster create --port 8082:30080@agent:0 -p 8081:80@loadbalancer --agents 2
docker exec k3d-k3s-default-agent-0 mkdir -p /tmp/kube
```

## Deploy log_output app into a K8S cluster with ClusterIP service

```
kubectl apply -f manifests
```

## Deploy ping-pong app into a K8S cluster with ClusterIP service 

We assume you are in log_output folder

```
kubectl apply -f ../ping-pong/manifests
```

Now you can access log_output web page browsing localhost:8081 and localhost:8081/pingpong for ping_pong app