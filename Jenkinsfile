pipeline {
    agent {
        // Utilizing a docker image with node and playwright deps installed
        docker {
            image 'mcr.microsoft.com/playwright:v1.42.1-focal'
            args '-u root'
        }
    }

    parameters {
        choice(name: 'TEST_TAGS', choices: ['@smoke', '@api', '@regression', '@ui'], description: 'Run specific subset of BDD features')
    }

    environment {
        // Authenticate Gemini CLI, assumed provided via Jenkins credentials bindings
        GEMINI_API_KEY = credentials('gemini-api-key')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Execute Playwright BDD Suite') {
            steps {
                // We use catchError to ensure the pipeline continues to Post actions even if tests fail
                catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                    sh "npx bddgen && npx playwright test --project=chromium --grep ${params.TEST_TAGS} | tee playwright-tests.log"
                }
            }
        }

        stage('AI Diagnostics Generation') {
            when {
                expression { currentBuild.result == 'UNSTABLE' || currentBuild.result == 'FAILURE' }
            }
            steps {
                script {
                    echo "Tests failed. Invoking Gemini CLI to analyze playwright-tests.log"
                    // Execute Gemini CLI to read log output and write top actionable summaries.
                    // Assumes gemini binary/npm package is available in path.
                    sh '''
                    gemini --prompt "
                    You are an expert QA engineer. Analyze this Playwright BDD test run log.
                    - Group failures by feature and scenario.
                    - Identify likely root causes (e.g., locator break, backend error, environment issue, flaky timing).
                    - Suggest the top 3 concrete next actions for the QA/dev team.
                    Keep it concise but actionable.
                    " < playwright-tests.log > ai-failure-summary.md
                    '''
                    
                    // Archive the AI-generated artifact for immediate engineer visibility
                    archiveArtifacts artifacts: 'ai-failure-summary.md', allowEmptyArchive: true
                }
            }
        }
    }

    post {
        always {
            // Publish the Allure Results directory globally on build completion
            allure includeProperties: false, jdk: '', results: [[path: 'allure-results']]
            
            // Clean up workspace to prevent node module bloat on runners
            cleanWs()
        }
    }
}
