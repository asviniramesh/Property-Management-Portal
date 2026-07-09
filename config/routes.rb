Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      post "sessions", to: "sessions#create"

      resources :properties do
        resources :buildings, shallow: true
      end

      resources :buildings, only: [] do
        resources :floors, shallow: true
        resources :units, shallow: true
      end

      resources :unit_categories do
        resources :unit_types, shallow: true
      end

      resources :units do
        resources :amenities, shallow: true
      end

      resources :amenities do
        resources :amenity_attributes, shallow: true
      end

      resources :users
      resources :bookings
      resources :maintenance_schedules
      resources :notifications
    end
  end
end
