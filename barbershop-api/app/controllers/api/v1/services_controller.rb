module Api
  module V1
    class ServicesController < ApplicationController
      def index
        services = Service.active.ordered
        services = services.by_category(params[:category])
        services = services.search(params[:q])
        render json: { services: services, meta: { total: services.count } }
      end

      def show
        service = Service.find_by!(slug: params[:id])
        render json: { service: service }
      rescue ActiveRecord::RecordNotFound
        service = Service.find(params[:id])
        render json: { service: service }
      end
    end
  end
end