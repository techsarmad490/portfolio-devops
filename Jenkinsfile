
pipeline {
    agent any

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t aahilsarmad5/portfolio-devops:build-%BUILD_NUMBER% .'
            }
        }

        stage('Test Docker Image') {
            steps {
                bat 'docker run --rm aahilsarmad5/portfolio-devops:build-%BUILD_NUMBER% nginx -t'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_TOKEN'
                )]) {
                    powershell '''
                        $env:DOCKER_TOKEN | docker login -u $env:DOCKER_USER --password-stdin
                        if ($LASTEXITCODE -ne 0) { exit 1 }

                        try {
                            docker push "aahilsarmad5/portfolio-devops:build-$env:BUILD_NUMBER"
                            if ($LASTEXITCODE -ne 0) { throw "Docker push failed" }
                        } finally {
                            docker logout
                        }
                    '''
                }
            }
        }
    }
}
