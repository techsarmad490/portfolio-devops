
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
                    credentialsId: 'dockerhub-ci-v2',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_TOKEN'
                )]) {
                    bat '''
                        @echo off
                        echo(%DOCKER_TOKEN%|docker login --username "%DOCKER_USER%" --password-stdin

                        if errorlevel 1 exit /b 1

                        docker push aahilsarmad5/portfolio-devops:build-%BUILD_NUMBER%

                        if errorlevel 1 (
                            docker logout
                            exit /b 1
                        )

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy Application') {
            steps {
                bat '''
                    @echo off

                    echo Pulling latest image...
                    docker pull aahilsarmad5/portfolio-devops:build-%BUILD_NUMBER%
                    if errorlevel 1 exit /b 1

                    echo Checking old container...
                    docker container inspect portfolio-container >nul 2>&1

                    if not errorlevel 1 (
                        docker rm -f portfolio-container
                        if errorlevel 1 exit /b 1
                    )

                    echo Deploying new container...
                    docker run -d --restart unless-stopped -p 127.0.0.1:8080:80 --name portfolio-container aahilsarmad5/portfolio-devops:build-%BUILD_NUMBER%

                    if errorlevel 1 exit /b 1
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                bat '''
                    curl.exe --fail --retry 5 --retry-connrefused --retry-delay 2 http://127.0.0.1:8080/
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
            echo 'Website is running at http://localhost:8080'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}
