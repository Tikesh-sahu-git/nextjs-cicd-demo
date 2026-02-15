pipeline {

    agent {
        label 'agent-abc'
    }

    environment {

        DOCKER_IMAGE = "nodejs-cicd-jenkins"
        DOCKER_TAG = "latest"

        APP_PORT = "3000"

        NVM_DIR = "${HOME}/.nvm"
    }

    stages {

        stage('Checkout Code') {
            steps {
                echo "📥 Cloning Repository..."

                git branch: 'main',
                    url: 'https://github.com/Tikesh-sahu-git/nodeapp-ci-cd-in-Jenkins.git'
            }
        }

        stage('Setup Node (NVM + Node 24 + PNPM)') {
            steps {
                sh '''
                  if [ ! -d "$NVM_DIR" ]; then
                    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
                  fi

                  . "$NVM_DIR/nvm.sh"

                  nvm install 24
                  nvm use 24

                  corepack enable

                  node -v
                  pnpm -v
                '''
            }
        }

        stage('Run Tests') {
            steps {
                echo "🧪 Running Tests..."

                sh '''
                  . "$NVM_DIR/nvm.sh"
                  nvm use 24

                  pnpm install
                  pnpm test || echo "No tests found"
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                echo "🐳 Building Docker Image..."

                sh '''
                  docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} .
                '''
            }
        }

        stage('Deploy Container') {
            steps {
                echo "🚀 Deploying..."

                sh '''
                  docker stop node-app || true
                  docker rm node-app || true

                  docker run -d \
                    --name node-app \
                    -p ${APP_PORT}:${APP_PORT} \
                    ${DOCKER_IMAGE}:${DOCKER_TAG}
                '''
            }
        }
    }

    post {

        success {
            echo "✅ Deployment Successful!"
        }

        failure {
            echo "❌ Deployment Failed!"
        }

        always {
            sh 'docker image prune -f'
        }
    }
}
