Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      # Auth
      post   "auth/register", to: "auth#register"
      post   "auth/login",    to: "auth#login"
      get    "auth/me",       to: "auth#me"

      # Services
      resources :services, only: [:index, :show]

      # Barbers
      resources :barbers, only: [:index, :show] do
        member do
          get :availability
        end
      end

      # Bookings
      resources :bookings, only: [:index, :show, :create, :destroy]
    end
  end

  # Health check
  get "health", to: proc { [200, {}, [{ status: "ok" }.to_json]] }
end