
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

                        echo Logging in to Docker Hub...
                        echo(%DOCKER_TOKEN%|docker login --username "%DOCKER_USER%" --password-stdin

                        if errorlevel 1 exit /b 1

                        echo Pushing Docker image...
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
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Please check console output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
